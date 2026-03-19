package com.artive.web.dto.applicant;

import com.artive.web.domain.Applicant;
import com.artive.web.domain.ApplicantFieldValue;
import com.artive.web.domain.Consent;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicantDetailResponse {
    private Long id;
    private Long categoryId;
    private String categoryName;
    private String name;
    private String phone;
    private String email;
    private LocalDate birthDate;
    private String gender;
    private String region;
    private String status;
    private String profileImageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<FieldValueResponse> fieldValues;
    private List<ConsentResponse> consents;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class FieldValueResponse {
        private Long id;
        private String fieldLabel;
        private String fieldType;
        private String value;

        public static FieldValueResponse from(ApplicantFieldValue fv) {
            return FieldValueResponse.builder()
                    .id(fv.getId())
                    .fieldLabel(fv.getCategoryField().getFieldLabel())
                    .fieldType(fv.getCategoryField().getFieldType())
                    .value(fv.getValue())
                    .build();
        }
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ConsentResponse {
        private String consentType;
        private Boolean isAgreed;
        private LocalDateTime agreedAt;

        public static ConsentResponse from(Consent c) {
            return ConsentResponse.builder()
                    .consentType(c.getConsentType())
                    .isAgreed(c.getIsAgreed())
                    .agreedAt(c.getAgreedAt())
                    .build();
        }
    }

    public static ApplicantDetailResponse from(Applicant a) {
        String imageUrl = a.getProfileImagePath() != null
                ? "/uploads/" + a.getProfileImagePath()
                : null;

        return ApplicantDetailResponse.builder()
                .id(a.getId())
                .categoryId(a.getCategory().getId())
                .categoryName(a.getCategory().getName())
                .name(a.getName())
                .phone(a.getPhone())
                .email(a.getEmail())
                .birthDate(a.getBirthDate())
                .gender(a.getGender())
                .region(a.getRegion())
                .status(a.getStatus())
                .profileImageUrl(imageUrl)
                .createdAt(a.getCreatedAt())
                .updatedAt(a.getUpdatedAt())
                .fieldValues(a.getFieldValues().stream()
                        .map(FieldValueResponse::from)
                        .toList())
                .consents(a.getConsents().stream()
                        .map(ConsentResponse::from)
                        .toList())
                .build();
    }
}
