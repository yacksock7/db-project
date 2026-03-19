package com.artive.web.dto;

import com.artive.web.domain.ServiceItem;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ServiceItemResponse {

    private Long id;
    private String title;
    private String description;
    private String icon;
    private Integer displayOrder;

    public static ServiceItemResponse from(ServiceItem serviceItem) {
        return ServiceItemResponse.builder()
                .id(serviceItem.getId())
                .title(serviceItem.getTitle())
                .description(serviceItem.getDescription())
                .icon(serviceItem.getIcon())
                .displayOrder(serviceItem.getDisplayOrder())
                .build();
    }
}
