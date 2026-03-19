package com.artive.web.dto;

import com.artive.web.domain.Consultation;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ConsultationResponse {

    private Long id;
    private String name;
    private String phone;
    private String email;
    private String message;
    private LocalDateTime createdAt;

    public static ConsultationResponse from(Consultation consultation) {
        return ConsultationResponse.builder()
                .id(consultation.getId())
                .name(consultation.getName())
                .phone(consultation.getPhone())
                .email(consultation.getEmail())
                .message(consultation.getMessage())
                .createdAt(consultation.getCreatedAt())
                .build();
    }
}
