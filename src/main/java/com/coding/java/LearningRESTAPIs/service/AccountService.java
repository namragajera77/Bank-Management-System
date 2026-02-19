package com.coding.java.LearningRESTAPIs.service;

import java.util.List;

import com.coding.java.LearningRESTAPIs.dto.AccountDTO;

public interface AccountService {
    List<AccountDTO> getAllAccounts();
    AccountDTO createAccount(AccountDTO accountDTO);
    AccountDTO getAccountById(Long id);
    List<AccountDTO> getAccountsByCustomerId(Long customerId);
    AccountDTO updateAccount(Long id, AccountDTO accountDTO);
    void closeAccount(Long id);
    void freezeAccount(Long id);
    AccountDTO getAccountByNumber(String accountNumber);
}
