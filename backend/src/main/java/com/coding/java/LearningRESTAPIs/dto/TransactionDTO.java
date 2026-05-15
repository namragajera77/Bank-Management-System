package com.coding.java.LearningRESTAPIs.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class TransactionDTO {
    private String message;
    private Long id;
    private BigDecimal amount;
    private LocalDateTime date;
    private Long fromAccountId;
    private Long toAccountId;
    private String type;
    private String description;
    private boolean relatedToViewer;
}
