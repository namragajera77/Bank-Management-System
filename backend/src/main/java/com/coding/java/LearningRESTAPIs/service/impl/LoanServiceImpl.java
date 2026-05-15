package com.coding.java.LearningRESTAPIs.service.impl;

import com.coding.java.LearningRESTAPIs.entity.Loan;
import com.coding.java.LearningRESTAPIs.repository.LoanRepository;
import com.coding.java.LearningRESTAPIs.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class LoanServiceImpl implements LoanService {

    @Autowired
    private LoanRepository loanRepository;

    @Override
    public Loan createLoan(Loan loan) {
        loan.setApplicationDate(LocalDate.now());
        loan.setStatus("PENDING");
        double emi = calculateEMI(loan.getLoanAmount(), loan.getRateOfInterest(), loan.getTenureMonths());
        loan.setMonthlyEMI(emi);
        loan.setRemainingAmount(loan.getLoanAmount());
        loan.setAmountPaid(0.0);
        return loanRepository.save(loan);
    }

    @Override
    public Optional<Loan> getLoanById(Long id) {
        return loanRepository.findById(id);
    }

    @Override
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    @Override
    public List<Loan> getLoansByCustomerId(Long customerId) {
        return loanRepository.findByCustomerId(customerId);
    }

    @Override
    public Loan updateLoan(Long id, Loan loan) {
        return loanRepository.findById(id).map(existingLoan -> {
            existingLoan.setLoanType(loan.getLoanType());
            existingLoan.setStatus(loan.getStatus());
            existingLoan.setDescription(loan.getDescription());
            return loanRepository.save(existingLoan);
        }).orElseThrow(() -> new RuntimeException("Loan not found"));
    }

    @Override
    public void deleteLoan(Long id) {
        loanRepository.deleteById(id);
    }

    @Override
    public List<Loan> getLoansByStatus(String status) {
        return loanRepository.findByStatus(status);
    }

    @Override
    public Double calculateEMI(Double principal, Double rate, Integer months) {
        Double monthlyRate = rate / 12 / 100;
        if (monthlyRate == 0) {
            return principal / months;
        }
        Double emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                     (Math.pow(1 + monthlyRate, months) - 1);
        return Math.round(emi * 100.0) / 100.0;
    }

    @Override
    public void approveLoan(Long loanId) {
        loanRepository.findById(loanId).ifPresent(loan -> {
            loan.setStatus("APPROVED");
            loan.setApprovalDate(LocalDate.now());
            loan.setStartDate(LocalDate.now());
            loan.setEndDate(LocalDate.now().plusMonths(loan.getTenureMonths()));
            loanRepository.save(loan);
        });
    }

    @Override
    public void rejectLoan(Long loanId) {
        loanRepository.findById(loanId).ifPresent(loan -> {
            loan.setStatus("REJECTED");
            loanRepository.save(loan);
        });
    }
}
