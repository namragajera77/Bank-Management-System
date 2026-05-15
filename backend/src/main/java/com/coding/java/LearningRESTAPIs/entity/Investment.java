package com.coding.java.LearningRESTAPIs.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "investments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Investment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    private String investmentType; // FIXED_DEPOSIT, MUTUAL_FUND, GOLD, BONDS
    private Double investmentAmount;
    private Double interestRate;
    private Integer tenureMonths;
    private LocalDate investmentDate;
    private LocalDate maturityDate;
    private String status; // ACTIVE, MATURED, CLOSED
    private Double currentValue;
    private Double returnsEarned;
    private Double expectedReturns;
    private String description;
}
