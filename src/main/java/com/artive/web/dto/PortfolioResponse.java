package com.artive.web.dto;

import com.artive.web.domain.Portfolio;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PortfolioResponse {

    private Long id;
    private String title;
    private String description;
    private String imageUrl;
    private String category;
    private LocalDateTime createdAt;

    public static PortfolioResponse from(Portfolio portfolio) {
        return PortfolioResponse.builder()
                .id(portfolio.getId())
                .title(portfolio.getTitle())
                .description(portfolio.getDescription())
                .imageUrl(portfolio.getImageUrl())
                .category(portfolio.getCategory())
                .createdAt(portfolio.getCreatedAt())
                .build();
    }
}
