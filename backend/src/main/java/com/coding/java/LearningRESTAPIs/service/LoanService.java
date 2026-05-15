package com.coding.java.LearningRESTAPIs.service;

import com.coding.java.LearningRESTAPIs.entity.Loan;
import java.util.List;
import java.util.Optional;

public interface LoanService {
    Loan createLoan(Loan loan);
    Optional<Loan> getLoanById(Long id);
    List<Loan> getAllLoans();
    List<Loan> getLoansByCustomerId(Long customerId);
    Loan updateLoan(Long id, Loan loan);
    void deleteLoan(Long id);
    List<Loan> getLoansByStatus(String status);
    Double calculateEMI(Double principal, Double rate, Integer months);
    void approveLoan(Long loanId);
    void rejectLoan(Long loanId);
}
