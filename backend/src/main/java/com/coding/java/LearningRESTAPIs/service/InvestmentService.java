package com.coding.java.LearningRESTAPIs.service;

import com.coding.java.LearningRESTAPIs.entity.Investment;
import java.util.List;
import java.util.Optional;

public interface InvestmentService {
    Investment createInvestment(Investment investment);
    Optional<Investment> getInvestmentById(Long id);
    List<Investment> getAllInvestments();
    List<Investment> getInvestmentsByCustomerId(Long customerId);
    Investment updateInvestment(Long id, Investment investment);
    void deleteInvestment(Long id);
    List<Investment> getActiveInvestments();
    Double calculateReturns(Investment investment);
}
