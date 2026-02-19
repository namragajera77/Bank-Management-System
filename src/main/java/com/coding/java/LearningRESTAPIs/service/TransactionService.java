package com.coding.java.LearningRESTAPIs.service;

import java.util.List;

import com.coding.java.LearningRESTAPIs.dto.TransactionDTO;

public interface TransactionService {
    TransactionDTO transfer(Long fromAccountId, Long toAccountId, TransactionDTO transactionDTO);
    List<TransactionDTO> getTransactionsByAccountId(Long accountId);
//    List<TransactionDTO> getRecentTransactions(int limit);
}
