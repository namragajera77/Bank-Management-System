package com.coding.java.LearningRESTAPIs.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "loan_emis")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoanEMI {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "loan_id")
    private Loan loan;

    private Integer emiNumber;
    private LocalDate dueDate;
    private Double emiAmount;
    private Double principalAmount;
    private Double interestAmount;
    private Double amountPaid;
    private String status; // PENDING, PAID, OVERDUE
    private LocalDate paidDate;
    private String paymentMode; // ONLINE, CHEQUE, CASH
}
