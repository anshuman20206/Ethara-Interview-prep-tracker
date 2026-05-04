package com.ethara.interviewprep.controller;

import com.ethara.interviewprep.dto.QuestionRequest;
import com.ethara.interviewprep.entity.Question;
import com.ethara.interviewprep.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {
    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping
    public List<Question> getQuestions(@RequestParam Long userId) {
        return questionService.getQuestions(userId);
    }

    @PostMapping
    public Question createQuestion(@Valid @RequestBody QuestionRequest request) {
        return questionService.createQuestion(request);
    }

    @PutMapping("/{id}")
    public Question updateQuestion(@PathVariable Long id, @Valid @RequestBody QuestionRequest request) {
        return questionService.updateQuestion(id, request);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteQuestion(@PathVariable Long id, @RequestParam Long userId) {
        questionService.deleteQuestion(id, userId);
        return Map.of("message", "Question deleted");
    }
}
