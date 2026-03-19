package com.artive.web.service;

import com.artive.web.domain.Category;
import com.artive.web.domain.CategoryField;
import com.artive.web.dto.category.*;
import com.artive.web.repository.CategoryFieldRepository;
import com.artive.web.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryFieldRepository categoryFieldRepository;

    public List<CategoryResponse> findAll() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(CategoryResponse::from)
                .toList();
    }

    public List<CategoryResponse> findAllActive() {
        return categoryRepository.findAllByIsActiveTrueOrderByDisplayOrderAsc().stream()
                .map(CategoryResponse::from)
                .toList();
    }

    public CategoryDetailResponse findById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found: " + id));
        return CategoryDetailResponse.from(category);
    }

    @Transactional
    public CategoryDetailResponse create(CategoryRequest req) {
        Category category = Category.builder()
                .name(req.getName())
                .description(req.getDescription())
                .isActive(req.getIsActive() != null ? req.getIsActive() : true)
                .displayOrder(req.getDisplayOrder())
                .build();
        categoryRepository.save(category);
        return CategoryDetailResponse.from(category);
    }

    @Transactional
    public CategoryDetailResponse update(Long id, CategoryRequest req) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found: " + id));
        category.update(req.getName(), req.getDescription(), req.getIsActive(), req.getDisplayOrder());
        return CategoryDetailResponse.from(category);
    }

    @Transactional
    public void delete(Long id) {
        categoryRepository.deleteById(id);
    }

    @Transactional
    public CategoryFieldResponse addField(Long categoryId, CategoryFieldRequest req) {
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));
        CategoryField field = CategoryField.builder()
                .category(category)
                .fieldName(req.getFieldName())
                .fieldLabel(req.getFieldLabel())
                .fieldType(req.getFieldType())
                .isRequired(req.getIsRequired() != null ? req.getIsRequired() : false)
                .displayOrder(req.getDisplayOrder())
                .options(req.getOptions())
                .build();
        categoryFieldRepository.save(field);
        return CategoryFieldResponse.from(field);
    }

    @Transactional
    public CategoryFieldResponse updateField(Long fieldId, CategoryFieldRequest req) {
        CategoryField field = categoryFieldRepository.findById(fieldId)
                .orElseThrow(() -> new RuntimeException("CategoryField not found: " + fieldId));
        field.update(req.getFieldName(), req.getFieldLabel(), req.getFieldType(),
                req.getIsRequired(), req.getDisplayOrder(), req.getOptions());
        return CategoryFieldResponse.from(field);
    }

    @Transactional
    public void deleteField(Long fieldId) {
        categoryFieldRepository.deleteById(fieldId);
    }
}
