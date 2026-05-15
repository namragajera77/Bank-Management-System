package com.coding.java.LearningRESTAPIs.advice;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleException(Exception exception, HttpServletRequest request) {
        String path = request.getRequestURI();
        if (path == null || !path.startsWith("/api/")) {
            throw new RuntimeException(exception);
        }

        HttpStatus status = HttpStatus.INTERNAL_SERVER_ERROR;
        String message = exception.getMessage() != null ? exception.getMessage() : "Unexpected error";
        String lowerMessage = message.toLowerCase();

        if (exception instanceof IllegalArgumentException) {
            status = HttpStatus.BAD_REQUEST;
        } else if (lowerMessage.contains("not logged in") || lowerMessage.contains("unauthorized")) {
            status = HttpStatus.UNAUTHORIZED;
        } else if (lowerMessage.contains("not found")) {
            status = HttpStatus.NOT_FOUND;
        }

        return ResponseEntity.status(status).body(Map.of(
                "success", false,
                "message", message,
                "status", status.value()
        ));
    }
}
