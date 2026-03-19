package com.artive.web.dto.category;

import com.artive.web.domain.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDetailResponse {
    private Long id;
    private String name;
    private String description;
    private Boolean isActive;
    private Integer displayOrder;
    private LocalDateTime createdAt;
    private List<CategoryFieldResponse> fields;

    public static CategoryDetailResponse from(Category c) {
        return CategoryDetailResponse.builder()
                .id(c.getId())
                .name(c.getName())
                .description(c.getDescription())
                .isActive(c.getIsActive())
                .displayOrder(c.getDisplayOrder())
                .createdAt(c.getCreatedAt())
                .fields(c.getFields().stream()
                        .map(CategoryFieldResponse::from)
                        .toList())
                .build();
    }
}
