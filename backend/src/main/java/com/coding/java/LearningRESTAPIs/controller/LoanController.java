package com.coding.java.LearningRESTAPIs.controller;

import com.coding.java.LearningRESTAPIs.entity.Loan;
import com.coding.java.LearningRESTAPIs.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/loans")
public class LoanController {

    @Autowired
    private LoanService loanService;

    @PostMapping("/apply")
    public Map<String, Object> applyForLoan(@RequestBody Loan loan) {
        try {
            Loan createdLoan = loanService.createLoan(loan);
            return Map.of(
                "success", true,
                "message", "Loan application submitted successfully",
                "loanId", createdLoan.getId(),
                "status", createdLoan.getStatus()
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/my-loans/{customerId}")
    public Map<String, Object> getMyLoans(@PathVariable Long customerId) {
        try {
            List<Loan> loans = loanService.getLoansByCustomerId(customerId);
            return Map.of("success", true, "loans", loans, "count", loans.size());
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/{loanId}")
    public Map<String, Object> getLoanDetails(@PathVariable Long loanId) {
        try {
            return loanService.getLoanById(loanId)
                .map(loan -> Map.of("success", true, "loan", (Object) loan))
                .orElse(Map.of("success", false, "message", "Loan not found"));
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/calculate-emi")
    public Map<String, Object> calculateEMI(
            @RequestParam Double principal,
            @RequestParam Double rate,
            @RequestParam Integer months) {
        try {
            Double emi = loanService.calculateEMI(principal, rate, months);
            Double totalAmount = emi * months;
            Double totalInterest = totalAmount - principal;
            
            return Map.of(
                "success", true,
                "monthlyEMI", emi,
                "totalAmount", totalAmount,
                "totalInterest", totalInterest,
                "months", months
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }
}
