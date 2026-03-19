package com.artive.web.controller.admin;

import com.artive.web.dto.category.*;
import com.artive.web.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/categories")
@RequiredArgsConstructor
public class AdminCategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> findAll() {
        return ResponseEntity.ok(categoryService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoryDetailResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(categoryService.findById(id));
    }

    @PostMapping
    public ResponseEntity<CategoryDetailResponse> create(@RequestBody CategoryRequest req) {
        return ResponseEntity.ok(categoryService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CategoryDetailResponse> update(@PathVariable Long id, @RequestBody CategoryRequest req) {
        return ResponseEntity.ok(categoryService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        categoryService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/fields")
    public ResponseEntity<CategoryFieldResponse> addField(@PathVariable Long id, @RequestBody CategoryFieldRequest req) {
        return ResponseEntity.ok(categoryService.addField(id, req));
    }

    @PutMapping("/fields/{fieldId}")
    public ResponseEntity<CategoryFieldResponse> updateField(@PathVariable Long fieldId, @RequestBody CategoryFieldRequest req) {
        return ResponseEntity.ok(categoryService.updateField(fieldId, req));
    }

    @DeleteMapping("/fields/{fieldId}")
    public ResponseEntity<Void> deleteField(@PathVariable Long fieldId) {
        categoryService.deleteField(fieldId);
        return ResponseEntity.noContent().build();
    }
}
