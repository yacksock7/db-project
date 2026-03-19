package com.artive.web.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "applicant_field_values")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicantFieldValue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "applicant_id")
    private Applicant applicant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_field_id")
    private CategoryField categoryField;

    @Column(columnDefinition = "TEXT")
    private String value;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
