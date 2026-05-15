package com.coding.java.LearningRESTAPIs.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "loans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Loan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    private String loanType; // HOME, AUTO, PERSONAL, EDUCATION
    private Double loanAmount;
    private Double principalAmount;
    private Double rateOfInterest;
    private Integer tenureMonths;
    private Double monthlyEMI;
    private String status; // APPROVED, PENDING, REJECTED, CLOSED
    private LocalDate applicationDate;
    private LocalDate approvalDate;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double amountPaid;
    private Double remainingAmount;
    private String purpose;
    private String description;

    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL)
    private List<LoanEMI> emis;
}
