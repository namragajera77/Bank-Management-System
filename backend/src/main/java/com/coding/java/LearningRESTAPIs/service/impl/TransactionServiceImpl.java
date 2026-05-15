package com.coding.java.LearningRESTAPIs.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.coding.java.LearningRESTAPIs.dto.TransactionDTO;
import com.coding.java.LearningRESTAPIs.repository.TransactionRepository;
import com.coding.java.LearningRESTAPIs.service.TransactionService;

@Service
public class TransactionServiceImpl implements TransactionService {
    @Autowired
    private TransactionRepository transactionRepository;
    @Autowired
    private com.coding.java.LearningRESTAPIs.repository.AccountRepository accountRepository;

    private TransactionDTO mapToDTO(com.coding.java.LearningRESTAPIs.entity.Transaction transaction) {
    TransactionDTO dto = new TransactionDTO();
    dto.setId(transaction.getId());
    dto.setAmount(transaction.getAmount());
    dto.setDate(transaction.getDate());
    dto.setFromAccountId(transaction.getFromAccount() != null ? transaction.getFromAccount().getId() : null);
    dto.setToAccountId(transaction.getToAccount() != null ? transaction.getToAccount().getId() : null);
    
    // Normalize type to only Debit or Credit. Controller will override to viewer-relative type when needed.
    if (transaction.getFromAccount() != null) {
        dto.setType("Debit");
        String acc = transaction.getFromAccount().getAccountNumber();
        dto.setDescription("Debit from " + acc + (transaction.getToAccount() != null ? " to " + transaction.getToAccount().getAccountNumber() : ""));
    } else {
        dto.setType("Credit");
        String acc = transaction.getToAccount() != null ? transaction.getToAccount().getAccountNumber() : "";
        dto.setDescription("Credit to " + acc);
    }
    return dto;
    }

    private com.coding.java.LearningRESTAPIs.entity.Transaction mapToEntity(TransactionDTO dto) {
    com.coding.java.LearningRESTAPIs.entity.Transaction transaction = new com.coding.java.LearningRESTAPIs.entity.Transaction();
    transaction.setId(dto.getId());
    transaction.setAmount(dto.getAmount());
    transaction.setDate(dto.getDate());
    // fromAccount and toAccount mapping should be handled in service if needed
    return transaction;
    }


    @Transactional
    public TransactionDTO transfer(Long fromAccountId, Long toAccountId, TransactionDTO transactionDTO) {
        try {
            // Input validation
            if (fromAccountId == null || toAccountId == null) {
                throw new IllegalArgumentException("Both sender and receiver account IDs are required.");
            }
            if (fromAccountId.equals(toAccountId)) {
                throw new IllegalArgumentException("Cannot transfer to the same account.");
            }
            if (transactionDTO.getAmount() == null || transactionDTO.getAmount().compareTo(java.math.BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException("Transfer amount must be greater than zero.");
            }

            // Validate both accounts exist and are active
            com.coding.java.LearningRESTAPIs.entity.Account fromAccount = accountRepository.findById(fromAccountId)
                .orElseThrow(() -> new IllegalArgumentException("Sender account not found."));
            com.coding.java.LearningRESTAPIs.entity.Account toAccount = accountRepository.findById(toAccountId)
                .orElseThrow(() -> new IllegalArgumentException("Receiver account not found."));
            if (!"Active".equalsIgnoreCase(fromAccount.getStatus())) {
                throw new IllegalArgumentException("Sender account is not active.");
            }
            if (!"Active".equalsIgnoreCase(toAccount.getStatus())) {
                throw new IllegalArgumentException("Receiver account is not active.");
            }

            // Balance check
            if (fromAccount.getBalance().compareTo(transactionDTO.getAmount()) < 0) {
                throw new IllegalArgumentException("Insufficient balance in sender account.");
            }

            // Atomic update
            fromAccount.setBalance(fromAccount.getBalance().subtract(transactionDTO.getAmount()));
            toAccount.setBalance(toAccount.getBalance().add(transactionDTO.getAmount()));
            accountRepository.save(fromAccount);
            accountRepository.save(toAccount);

            // Insert a single transaction record for this transfer
            com.coding.java.LearningRESTAPIs.entity.Transaction txn = new com.coding.java.LearningRESTAPIs.entity.Transaction();
            txn.setAmount(transactionDTO.getAmount());
            txn.setDate(java.time.LocalDateTime.now());
            txn.setFromAccount(fromAccount);
            txn.setToAccount(toAccount);
            txn = transactionRepository.save(txn);

            // Success message
            String msg = String.format("₹%s successfully transferred from %s to %s at %s.",
                transactionDTO.getAmount(),
                fromAccount.getAccountNumber(),
                toAccount.getAccountNumber(),
                java.time.LocalDateTime.now().toString());
            TransactionDTO result = new TransactionDTO();
            result.setAmount(transactionDTO.getAmount());
            result.setDate(java.time.LocalDateTime.now());
            result.setFromAccountId(fromAccount.getId());
            result.setToAccountId(toAccount.getId());
            result.setId(txn.getId());
            result.setMessage(msg);
            System.out.println(msg);
            return result;
        } catch (Exception e) {
            // Rollback will happen automatically due to @Transactional
            System.err.println("Transfer failed: " + e.getMessage());
            throw new RuntimeException("Transfer failed: " + e.getMessage());
        }
    }

    @Override
    public List<TransactionDTO> getTransactionsByAccountId(Long accountId) {
        List<com.coding.java.LearningRESTAPIs.entity.Transaction> transactions = transactionRepository.findByFromAccountIdOrToAccountIdOrderByDateDesc(accountId, accountId);
        return transactions.stream().map(this::mapToDTO).toList();
    }

//    @Override
//    public List<TransactionDTO> getRecentTransactions(int limit) {
//        org.springframework.data.domain.PageRequest page = org.springframework.data.domain.PageRequest.of(0, Math.max(1, limit));
//        List<com.coding.java.LearningRESTAPIs.entity.Transaction> transactions = transactionRepository.findAllByOrderByDateDesc(page);
//        return transactions.stream().map(this::mapToDTO).toList();
//    }
}
