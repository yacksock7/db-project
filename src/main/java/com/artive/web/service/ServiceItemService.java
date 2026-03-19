package com.artive.web.service;

import com.artive.web.dto.ServiceItemResponse;
import com.artive.web.repository.ServiceItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ServiceItemService {

    private final ServiceItemRepository serviceItemRepository;

    public List<ServiceItemResponse> findAll() {
        return serviceItemRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(ServiceItemResponse::from)
                .toList();
    }
}
