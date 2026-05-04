package com.ethara.interviewprep.dto;

import java.util.List;

public class ResumeAnalyzeResponse {
    private int wordCount;
    private int score;
    private List<String> suggestions;

    public ResumeAnalyzeResponse(int wordCount, int score, List<String> suggestions) {
        this.wordCount = wordCount;
        this.score = score;
        this.suggestions = suggestions;
    }

    public int getWordCount() {
        return wordCount;
    }

    public int getScore() {
        return score;
    }

    public List<String> getSuggestions() {
        return suggestions;
    }
}
