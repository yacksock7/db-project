package com.artive.web.controller;

import com.artive.web.dto.ConsultationRequest;
import com.artive.web.dto.ConsultationResponse;
import com.artive.web.service.ConsultationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@RequiredArgsConstructor
public class ConsultationController {

    private final ConsultationService consultationService;

    @PostMapping
    public ResponseEntity<ConsultationResponse> create(@Valid @RequestBody ConsultationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(consultationService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<ConsultationResponse>> findAll() {
        return ResponseEntity.ok(consultationService.findAll());
    }
}
