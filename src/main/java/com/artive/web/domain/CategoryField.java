package com.artive.web.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "category_fields")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryField {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    private String fieldName;

    private String fieldLabel;

    private String fieldType;

    @Builder.Default
    private Boolean isRequired = false;

    private Integer displayOrder;

    @Column(columnDefinition = "TEXT")
    private String options;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    public void update(String fieldName, String fieldLabel, String fieldType,
                       Boolean isRequired, Integer displayOrder, String options) {
        this.fieldName = fieldName;
        this.fieldLabel = fieldLabel;
        this.fieldType = fieldType;
        this.isRequired = isRequired;
        this.displayOrder = displayOrder;
        this.options = options;
    }
}
