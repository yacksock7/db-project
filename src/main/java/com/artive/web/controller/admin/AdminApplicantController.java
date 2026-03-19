package com.artive.web.controller.admin;

import com.artive.web.dto.admin.DashboardResponse;
import com.artive.web.dto.applicant.ApplicantDetailResponse;
import com.artive.web.dto.applicant.ApplicantResponse;
import com.artive.web.service.ApplicantService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/applicants")
@RequiredArgsConstructor
public class AdminApplicantController {

    private final ApplicantService applicantService;

    @GetMapping
    public ResponseEntity<Page<ApplicantResponse>> findAll(
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(applicantService.findWithFilters(categoryId, status, PageRequest.of(page, size)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApplicantDetailResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(applicantService.findById(id));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApplicantResponse> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(applicantService.updateStatus(id, body.get("status")));
    }

    @PatchMapping("/bulk-status")
    public ResponseEntity<Void> updateStatusBulk(@RequestBody Map<String, Object> body) {
        @SuppressWarnings("unchecked")
        List<Integer> rawIds = (List<Integer>) body.get("ids");
        List<Long> ids = rawIds.stream().map(Integer::longValue).toList();
        String status = (String) body.get("status");
        applicantService.updateStatusBulk(ids, status);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboard() {
        return ResponseEntity.ok(applicantService.getDashboard());
    }
}
