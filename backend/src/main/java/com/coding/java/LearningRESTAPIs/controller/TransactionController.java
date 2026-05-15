package com.coding.java.LearningRESTAPIs.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.coding.java.LearningRESTAPIs.dto.TransactionDTO;
import com.coding.java.LearningRESTAPIs.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    @Autowired
    private TransactionService transactionService;


    @PostMapping("/transfer/{fromAccountId}/{toAccountId}")
    public TransactionDTO transfer(@PathVariable Long fromAccountId, @PathVariable Long toAccountId, @RequestBody TransactionDTO transactionDTO) {
        return transactionService.transfer(fromAccountId, toAccountId, transactionDTO);
    }

    @GetMapping("/account/{accountId}")
    public List<TransactionDTO> getTransactionsByAccount(@PathVariable Long accountId) {
        return transactionService.getTransactionsByAccountId(accountId);
    }
}
