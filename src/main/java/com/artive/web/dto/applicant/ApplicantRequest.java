package com.artive.web.dto.applicant;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ApplicantRequest {
    private Long categoryId;
    private String name;
    private String phone;
    private String email;
    private String birthDate;
    private String gender;
    private String region;
    private List<FieldValueRequest> fieldValues;
    private List<ConsentRequest> consents;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FieldValueRequest {
        private Long categoryFieldId;
        private String value;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ConsentRequest {
        private String consentType;
        private Boolean isAgreed;
    }
}
