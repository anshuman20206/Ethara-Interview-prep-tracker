package com.ethara.interviewprep.dto;

public class AuthResponse {
    private Long userId;
    private String name;
    private String email;

    public AuthResponse(Long userId, String name, String email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public Long getUserId() {
        return userId;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }
}
