package com.ethara.interviewprep.service;

import com.ethara.interviewprep.dto.QuestionRequest;
import com.ethara.interviewprep.entity.Question;
import com.ethara.interviewprep.entity.User;
import com.ethara.interviewprep.repository.QuestionRepository;
import com.ethara.interviewprep.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class QuestionService {
    private final QuestionRepository questionRepository;
    private final UserRepository userRepository;

    public QuestionService(QuestionRepository questionRepository, UserRepository userRepository) {
        this.questionRepository = questionRepository;
        this.userRepository = userRepository;
    }

    public List<Question> getQuestions(Long userId) {
        return questionRepository.findByUserId(userId);
    }

    public Question createQuestion(QuestionRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        Question question = new Question();
        question.setUser(user);
        question.setQuestion(request.getQuestion());
        question.setStatus(request.getStatus());
        return questionRepository.save(question);
    }

    public Question updateQuestion(Long id, QuestionRequest request) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Question not found"));
        if (!question.getUser().getId().equals(request.getUserId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Question does not belong to user");
        }
        question.setQuestion(request.getQuestion());
        question.setStatus(request.getStatus());
        return questionRepository.save(question);
    }

    public void deleteQuestion(Long id, Long userId) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Question not found"));
        if (!question.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Question does not belong to user");
        }
        questionRepository.delete(question);
    }
}
