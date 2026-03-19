package com.artive.web.service;

import com.artive.web.domain.*;
import com.artive.web.dto.admin.DashboardResponse;
import com.artive.web.dto.applicant.ApplicantDetailResponse;
import com.artive.web.dto.applicant.ApplicantRequest;
import com.artive.web.dto.applicant.ApplicantResponse;
import com.artive.web.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ApplicantService {

    private final ApplicantRepository applicantRepository;
    private final CategoryRepository categoryRepository;
    private final CategoryFieldRepository categoryFieldRepository;
    private final ApplicantFieldValueRepository applicantFieldValueRepository;
    private final ConsentRepository consentRepository;

    @Value("${app.upload-dir:./uploads}")
    private String uploadDir;

    private String saveFile(MultipartFile file) {
        try {
            Path uploadPath = Paths.get(uploadDir, "profiles").toAbsolutePath().normalize();
            Files.createDirectories(uploadPath);

            String ext = "";
            String originalName = file.getOriginalFilename();
            if (originalName != null && originalName.contains(".")) {
                ext = originalName.substring(originalName.lastIndexOf("."));
            }
            String fileName = UUID.randomUUID() + ext;
            Path filePath = uploadPath.resolve(fileName);
            file.transferTo(filePath.toFile());

            return "profiles/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("파일 저장 실패", e);
        }
    }

    @Transactional
    public ApplicantResponse create(ApplicantRequest req, MultipartFile profileImage) {
        Category category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found: " + req.getCategoryId()));

        String imagePath = null;
        if (profileImage != null && !profileImage.isEmpty()) {
            imagePath = saveFile(profileImage);
        }

        Applicant applicant = Applicant.builder()
                .category(category)
                .name(req.getName())
                .phone(req.getPhone())
                .email(req.getEmail())
                .birthDate(req.getBirthDate() != null ? LocalDate.parse(req.getBirthDate()) : null)
                .gender(req.getGender())
                .region(req.getRegion())
                .profileImagePath(imagePath)
                .build();

        applicantRepository.save(applicant);

        if (req.getFieldValues() != null) {
            for (ApplicantRequest.FieldValueRequest fvReq : req.getFieldValues()) {
                CategoryField categoryField = categoryFieldRepository.findById(fvReq.getCategoryFieldId())
                        .orElseThrow(() -> new RuntimeException("CategoryField not found: " + fvReq.getCategoryFieldId()));
                ApplicantFieldValue fieldValue = ApplicantFieldValue.builder()
                        .applicant(applicant)
                        .categoryField(categoryField)
                        .value(fvReq.getValue())
                        .build();
                applicant.getFieldValues().add(fieldValue);
            }
        }

        if (req.getConsents() != null) {
            for (ApplicantRequest.ConsentRequest cReq : req.getConsents()) {
                Consent consent = Consent.builder()
                        .applicant(applicant)
                        .consentType(cReq.getConsentType())
                        .isAgreed(cReq.getIsAgreed())
                        .agreedAt(Boolean.TRUE.equals(cReq.getIsAgreed()) ? LocalDateTime.now() : null)
                        .build();
                applicant.getConsents().add(consent);
            }
        }

        return ApplicantResponse.from(applicant);
    }

    public Page<ApplicantResponse> findAll(Pageable pageable) {
        return applicantRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(ApplicantResponse::from);
    }

    public Page<ApplicantResponse> findByCategory(Long categoryId, Pageable pageable) {
        return applicantRepository.findByCategoryIdOrderByCreatedAtDesc(categoryId, pageable)
                .map(ApplicantResponse::from);
    }

    public Page<ApplicantResponse> findWithFilters(Long categoryId, String status, Pageable pageable) {
        if (categoryId != null && status != null) {
            return applicantRepository.findByCategoryIdAndStatusOrderByCreatedAtDesc(categoryId, status, pageable)
                    .map(ApplicantResponse::from);
        } else if (categoryId != null) {
            return applicantRepository.findByCategoryIdOrderByCreatedAtDesc(categoryId, pageable)
                    .map(ApplicantResponse::from);
        } else if (status != null) {
            return applicantRepository.findByStatusOrderByCreatedAtDesc(status, pageable)
                    .map(ApplicantResponse::from);
        } else {
            return applicantRepository.findAllByOrderByCreatedAtDesc(pageable)
                    .map(ApplicantResponse::from);
        }
    }

    public ApplicantDetailResponse findById(Long id) {
        Applicant applicant = applicantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Applicant not found: " + id));
        return ApplicantDetailResponse.from(applicant);
    }

    @Transactional
    public ApplicantResponse updateStatus(Long id, String status) {
        Applicant applicant = applicantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Applicant not found: " + id));
        applicant.updateStatus(status);
        return ApplicantResponse.from(applicant);
    }

    @Transactional
    public void updateStatusBulk(List<Long> ids, String status) {
        for (Long id : ids) {
            Applicant applicant = applicantRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Applicant not found: " + id));
            applicant.updateStatus(status);
        }
    }

    public long count() {
        return applicantRepository.count();
    }

    public DashboardResponse getDashboard() {
        long totalCount = applicantRepository.count();

        LocalDateTime todayStart = LocalDate.now().atStartOfDay();
        LocalDateTime weekStart = LocalDate.now().minusDays(7).atStartOfDay();
        LocalDateTime monthStart = LocalDate.now().minusDays(30).atStartOfDay();

        long todayCount = applicantRepository.countByCreatedAtAfter(todayStart);
        long weekCount = applicantRepository.countByCreatedAtAfter(weekStart);
        long monthCount = applicantRepository.countByCreatedAtAfter(monthStart);

        Map<String, Long> categoryStats = new LinkedHashMap<>();
        List<Category> categories = categoryRepository.findAllByOrderByDisplayOrderAsc();
        for (Category c : categories) {
            categoryStats.put(c.getName(), applicantRepository.countByCategoryId(c.getId()));
        }

        Map<String, Long> statusStats = new LinkedHashMap<>();
        statusStats.put("NEW", applicantRepository.countByStatus("NEW"));
        statusStats.put("CONFIRMED", applicantRepository.countByStatus("CONFIRMED"));
        statusStats.put("SOLD", applicantRepository.countByStatus("SOLD"));
        statusStats.put("EXCLUDED", applicantRepository.countByStatus("EXCLUDED"));

        List<ApplicantResponse> recentApplicants = applicantRepository
                .findAllByOrderByCreatedAtDesc(PageRequest.of(0, 10))
                .map(ApplicantResponse::from)
                .getContent();

        return DashboardResponse.builder()
                .totalCount(totalCount)
                .todayCount(todayCount)
                .weekCount(weekCount)
                .monthCount(monthCount)
                .categoryStats(categoryStats)
                .statusStats(statusStats)
                .recentApplicants(recentApplicants)
                .build();
    }
}
