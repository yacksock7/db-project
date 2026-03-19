package com.artive.web.service;

import com.artive.web.domain.AdminUser;
import com.artive.web.dto.admin.AdminLoginRequest;
import com.artive.web.dto.admin.AdminLoginResponse;
import com.artive.web.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminAuthService {

    private final AdminUserRepository adminUserRepository;
    private final ConcurrentHashMap<String, AdminUser> tokenStore = new ConcurrentHashMap<>();

    public AdminLoginResponse login(AdminLoginRequest req) {
        AdminUser user = adminUserRepository.findByUsername(req.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!user.getPassword().equals(req.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = UUID.randomUUID().toString();
        tokenStore.put(token, user);

        return AdminLoginResponse.builder()
                .token(token)
                .name(user.getName())
                .role(user.getRole())
                .build();
    }

    public AdminUser validateToken(String token) {
        AdminUser user = tokenStore.get(token);
        if (user == null) {
            throw new RuntimeException("Invalid or expired token");
        }
        return user;
    }
}
