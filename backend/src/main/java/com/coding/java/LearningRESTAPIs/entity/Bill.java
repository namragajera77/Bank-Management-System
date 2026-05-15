package com.coding.java.LearningRESTAPIs.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "bills")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "account_id")
    private Account account;

    private String billType; // ELECTRICITY, WATER, MOBILE, BROADBAND, INSURANCE
    private String billProvider;
    private Double billAmount;
    private LocalDate billDate;
    private LocalDate dueDate;
    private String status; // PENDING, PAID, OVERDUE
    private LocalDate paidDate;
    private String referenceNumber;
    private String description;
}
