package com.artive.web.dto.category;

import com.artive.web.domain.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryResponse {
    private Long id;
    private String name;
    private String description;
    private Boolean isActive;
    private Integer displayOrder;
    private int fieldCount;
    private LocalDateTime createdAt;

    public static CategoryResponse from(Category c) {
        return CategoryResponse.builder()
                .id(c.getId())
                .name(c.getName())
                .description(c.getDescription())
                .isActive(c.getIsActive())
                .displayOrder(c.getDisplayOrder())
                .fieldCount(c.getFields().size())
                .createdAt(c.getCreatedAt())
                .build();
    }
}
