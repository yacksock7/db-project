package com.artive.web.repository;

import com.artive.web.domain.Portfolio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    List<Portfolio> findAllByOrderByCreatedAtDesc();
    List<Portfolio> findByCategoryOrderByCreatedAtDesc(String category);
}
