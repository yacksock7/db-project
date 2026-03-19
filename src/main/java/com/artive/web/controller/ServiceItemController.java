package com.artive.web.controller;

import com.artive.web.dto.ServiceItemResponse;
import com.artive.web.service.ServiceItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceItemController {

    private final ServiceItemService serviceItemService;

    @GetMapping
    public ResponseEntity<List<ServiceItemResponse>> findAll() {
        return ResponseEntity.ok(serviceItemService.findAll());
    }
}
