package com.ethara.interviewprep.service;

import com.ethara.interviewprep.dto.ResumeAnalyzeRequest;
import com.ethara.interviewprep.dto.ResumeAnalyzeResponse;
import com.ethara.interviewprep.entity.ResumeAnalysis;
import com.ethara.interviewprep.entity.User;
import com.ethara.interviewprep.repository.ResumeAnalysisRepository;
import com.ethara.interviewprep.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class ResumeAnalyzerService {
    private static final List<String> TECH_KEYWORDS = List.of("java", "sql", "react", "spring", "javascript", "python");

    private final UserRepository userRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;

    public ResumeAnalyzerService(UserRepository userRepository, ResumeAnalysisRepository resumeAnalysisRepository) {
        this.userRepository = userRepository;
        this.resumeAnalysisRepository = resumeAnalysisRepository;
    }

    public ResumeAnalyzeResponse analyze(ResumeAnalyzeRequest request) {
        String normalized = request.getResumeText().toLowerCase(Locale.ROOT);
        int wordCount = request.getResumeText().trim().isEmpty() ? 0 : request.getResumeText().trim().split("\\s+").length;

        List<String> suggestions = new ArrayList<>();
        int score = 100;

        if (wordCount < 300) {
            suggestions.add("Resume is too short. Target at least 300 words.");
            score -= 20;
        }

        if (!normalized.contains("skills")) {
            suggestions.add("Add a dedicated Skills section.");
            score -= 20;
        }

        if (!normalized.contains("project")) {
            suggestions.add("Add projects section with at least 2 strong projects.");
            score -= 25;
        }

        boolean hasTechKeyword = TECH_KEYWORDS.stream().anyMatch(normalized::contains);
        if (!hasTechKeyword) {
            suggestions.add("Add relevant technical skills like Java, SQL, React, or Spring.");
            score -= 20;
        }

        if (!normalized.contains("experience") && !normalized.contains("intern")) {
            suggestions.add("Include experience/internship details with measurable impact.");
            score -= 15;
        }

        if (suggestions.isEmpty()) {
            suggestions.add("Great job. Your resume covers the key sections.");
        }

        score = Math.max(score, 0);

        if (request.getUserId() != null) {
            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
            ResumeAnalysis analysis = new ResumeAnalysis();
            analysis.setUser(user);
            analysis.setFeedback(String.join(" | ", suggestions));
            resumeAnalysisRepository.save(analysis);
        }

        return new ResumeAnalyzeResponse(wordCount, score, suggestions);
    }
}
