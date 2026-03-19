package com.artive.web.service;

import com.artive.web.dto.PortfolioResponse;
import com.artive.web.repository.PortfolioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PortfolioService {

    private final PortfolioRepository portfolioRepository;

    public List<PortfolioResponse> findAll() {
        return portfolioRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(PortfolioResponse::from)
                .toList();
    }

    public List<PortfolioResponse> findByCategory(String category) {
        return portfolioRepository.findByCategoryOrderByCreatedAtDesc(category).stream()
                .map(PortfolioResponse::from)
                .toList();
    }
}
