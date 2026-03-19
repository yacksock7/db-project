package com.artive.web.repository;

import com.artive.web.domain.CategoryField;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryFieldRepository extends JpaRepository<CategoryField, Long> {
    List<CategoryField> findByCategoryIdOrderByDisplayOrderAsc(Long categoryId);
}
