package com.artive.web.dto.category;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class CategoryFieldRequest {
    private String fieldName;
    private String fieldLabel;
    private String fieldType;
    private Boolean isRequired;
    private Integer displayOrder;
    private String options;
}
