package com.artive.web.dto.applicant;

import com.artive.web.domain.Applicant;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicantResponse {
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

    public static ApplicantResponse from(Applicant a) {
        String imageUrl = a.getProfileImagePath() != null
                ? "/uploads/" + a.getProfileImagePath()
                : null;

        return ApplicantResponse.builder()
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
                .build();
    }
}
