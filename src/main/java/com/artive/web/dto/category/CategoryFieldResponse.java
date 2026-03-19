package com.artive.web.dto.category;

import com.artive.web.domain.CategoryField;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryFieldResponse {
    private Long id;
    private String fieldName;
    private String fieldLabel;
    private String fieldType;
    private Boolean isRequired;
    private Integer displayOrder;
    private String options;
    private LocalDateTime createdAt;

    public static CategoryFieldResponse from(CategoryField f) {
        return CategoryFieldResponse.builder()
                .id(f.getId())
                .fieldName(f.getFieldName())
                .fieldLabel(f.getFieldLabel())
                .fieldType(f.getFieldType())
                .isRequired(f.getIsRequired())
                .displayOrder(f.getDisplayOrder())
                .options(f.getOptions())
                .createdAt(f.getCreatedAt())
                .build();
    }
}
