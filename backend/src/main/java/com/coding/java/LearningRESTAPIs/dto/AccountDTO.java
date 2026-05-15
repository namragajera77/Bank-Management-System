package com.coding.java.LearningRESTAPIs.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AccountDTO {

    private Long id;
    private String accountNumber;
    private BigDecimal balance;
    private String type;
    private String status;
    private Long customerId;
    private java.time.LocalDateTime createdDate;
    private java.time.LocalDateTime lastTransactionDate;
    private java.util.List<com.coding.java.LearningRESTAPIs.dto.TransactionDTO> recentTransactions;


    @Override
    public String toString() {
        return "AccountDTO{" +
                "id=" + id +
                ", accountNumber='" + accountNumber + '\'' +
                ", balance=" + balance +
                ", type='" + type + '\'' +
                ", status='" + status + '\'' +
                ", customerId=" + customerId +
                ", createdDate=" + createdDate +
                ", lastTransactionDate=" + lastTransactionDate +
                ", recentTransactions=" + recentTransactions +
                '}';
    }
}
