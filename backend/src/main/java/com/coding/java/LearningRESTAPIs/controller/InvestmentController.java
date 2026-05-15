package com.coding.java.LearningRESTAPIs.controller;

import com.coding.java.LearningRESTAPIs.entity.Investment;
import com.coding.java.LearningRESTAPIs.service.InvestmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/investments")
public class InvestmentController {

    @Autowired
    private InvestmentService investmentService;

    @PostMapping("/create")
    public Map<String, Object> createInvestment(@RequestBody Investment investment) {
        try {
            Investment created = investmentService.createInvestment(investment);
            return Map.of(
                "success", true,
                "message", "Investment created successfully",
                "investmentId", created.getId(),
                "expectedReturns", created.getExpectedReturns()
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/my-investments/{customerId}")
    public Map<String, Object> getMyInvestments(@PathVariable Long customerId) {
        try {
            List<Investment> investments = investmentService.getInvestmentsByCustomerId(customerId);
            Double totalInvested = investments.stream()
                .mapToDouble(Investment::getInvestmentAmount)
                .sum();
            Double totalReturns = investments.stream()
                .mapToDouble(i -> i.getExpectedReturns() != null ? i.getExpectedReturns() : 0)
                .sum();
            
            return Map.of(
                "success", true,
                "investments", investments,
                "count", investments.size(),
                "totalInvested", totalInvested,
                "totalExpectedReturns", totalReturns
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/{investmentId}")
    public Map<String, Object> getInvestmentDetails(@PathVariable Long investmentId) {
        try {
            return investmentService.getInvestmentById(investmentId)
                .map(inv -> Map.of("success", true, "investment", (Object) inv))
                .orElse(Map.of("success", false, "message", "Investment not found"));
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }
}
