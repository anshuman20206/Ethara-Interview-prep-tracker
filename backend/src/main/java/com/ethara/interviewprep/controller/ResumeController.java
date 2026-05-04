package com.ethara.interviewprep.controller;

import com.ethara.interviewprep.dto.ResumeAnalyzeRequest;
import com.ethara.interviewprep.dto.ResumeAnalyzeResponse;
import com.ethara.interviewprep.service.ResumeAnalyzerService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/resume")
public class ResumeController {
    private final ResumeAnalyzerService resumeAnalyzerService;

    public ResumeController(ResumeAnalyzerService resumeAnalyzerService) {
        this.resumeAnalyzerService = resumeAnalyzerService;
    }

    @PostMapping("/analyze")
    public ResumeAnalyzeResponse analyze(@Valid @RequestBody ResumeAnalyzeRequest request) {
        return resumeAnalyzerService.analyze(request);
    }
}
