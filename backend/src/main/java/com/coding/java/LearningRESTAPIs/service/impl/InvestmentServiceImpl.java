package com.coding.java.LearningRESTAPIs.service.impl;

import com.coding.java.LearningRESTAPIs.entity.Investment;
import com.coding.java.LearningRESTAPIs.repository.InvestmentRepository;
import com.coding.java.LearningRESTAPIs.service.InvestmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class InvestmentServiceImpl implements InvestmentService {

    @Autowired
    private InvestmentRepository investmentRepository;

    @Override
    public Investment createInvestment(Investment investment) {
        investment.setInvestmentDate(LocalDate.now());
        investment.setMaturityDate(LocalDate.now().plusMonths(investment.getTenureMonths()));
        investment.setStatus("ACTIVE");
        investment.setCurrentValue(investment.getInvestmentAmount());
        
        Double expectedReturns = calculateReturns(investment);
        investment.setExpectedReturns(expectedReturns);
        investment.setReturnsEarned(0.0);
        
        return investmentRepository.save(investment);
    }

    @Override
    public Optional<Investment> getInvestmentById(Long id) {
        return investmentRepository.findById(id);
    }

    @Override
    public List<Investment> getAllInvestments() {
        return investmentRepository.findAll();
    }

    @Override
    public List<Investment> getInvestmentsByCustomerId(Long customerId) {
        return investmentRepository.findByCustomerId(customerId);
    }

    @Override
    public Investment updateInvestment(Long id, Investment investment) {
        return investmentRepository.findById(id).map(existing -> {
            existing.setInvestmentType(investment.getInvestmentType());
            existing.setDescription(investment.getDescription());
            existing.setCurrentValue(investment.getCurrentValue());
            return investmentRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Investment not found"));
    }

    @Override
    public void deleteInvestment(Long id) {
        investmentRepository.deleteById(id);
    }

    @Override
    public List<Investment> getActiveInvestments() {
        return investmentRepository.findByStatus("ACTIVE");
    }

    @Override
    public Double calculateReturns(Investment investment) {
        // Simple interest calculation
        Double principal = investment.getInvestmentAmount();
        Double rate = investment.getInterestRate();
        Integer years = investment.getTenureMonths() / 12;
        
        Double returns = (principal * rate * years) / 100;
        return Math.round(returns * 100.0) / 100.0;
    }
}
