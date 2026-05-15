package com.coding.java.LearningRESTAPIs.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coding.java.LearningRESTAPIs.dto.AccountDTO;
import com.coding.java.LearningRESTAPIs.repository.AccountRepository;
import com.coding.java.LearningRESTAPIs.service.AccountService;

@Service
public class AccountServiceImpl implements AccountService {
    @Override
    public List<AccountDTO> getAllAccounts() {
        List<com.coding.java.LearningRESTAPIs.entity.Account> accounts = accountRepository.findAll();
        return accounts.stream().map(this::mapToDTO).toList();
    }
    @Autowired
    private AccountRepository accountRepository;
    @Autowired
    private com.coding.java.LearningRESTAPIs.repository.CustomerRepository customerRepository;

    private AccountDTO mapToDTO(com.coding.java.LearningRESTAPIs.entity.Account account) {
        AccountDTO dto = new AccountDTO();
        dto.setId(account.getId());
        dto.setAccountNumber(account.getAccountNumber());
        dto.setBalance(account.getBalance());
        dto.setType(account.getType());
        dto.setStatus(account.getStatus());
    dto.setCustomerId(account.getCustomer() != null ? account.getCustomer().getId() : null);
    dto.setCreatedDate(account.getCreatedDate());
        return dto;
    }

    private com.coding.java.LearningRESTAPIs.entity.Account mapToEntity(AccountDTO dto) {
        com.coding.java.LearningRESTAPIs.entity.Account account = new com.coding.java.LearningRESTAPIs.entity.Account();
        account.setId(dto.getId());
        account.setAccountNumber(dto.getAccountNumber());
        account.setBalance(dto.getBalance());
        account.setType(dto.getType());
        account.setStatus(dto.getStatus());
        // Customer mapping should be handled in service if needed
        return account;
    }

    @Override
    public AccountDTO createAccount(AccountDTO accountDTO) {
        com.coding.java.LearningRESTAPIs.entity.Account account = mapToEntity(accountDTO);
        // Set customer from customerId
        if (accountDTO.getCustomerId() != null) {
            com.coding.java.LearningRESTAPIs.entity.Customer customer = customerRepository.findById(accountDTO.getCustomerId()).orElse(null);
            if (customer != null) {
                account.setCustomer(customer);
            }
        }
        // Set default status and balance if not provided
        if (account.getStatus() == null) {
            account.setStatus("Active");
        }
        if (account.getBalance() == null) {
            account.setBalance(accountDTO.getBalance() != null ? accountDTO.getBalance() : java.math.BigDecimal.ZERO);
        }
        // Generate 12-digit account number
        String accountNumber = String.format("%012d", (long)(Math.random() * 1_000_000_000_000L));
        account.setAccountNumber(accountNumber);
        account.setCreatedDate(java.time.LocalDateTime.now());
        account = accountRepository.save(account);
        return mapToDTO(account);
    }

    @Override
    public AccountDTO getAccountById(Long id) {
        com.coding.java.LearningRESTAPIs.entity.Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        return mapToDTO(account);
    }

    @Override
    public List<AccountDTO> getAccountsByCustomerId(Long customerId) {
        List<com.coding.java.LearningRESTAPIs.entity.Account> accounts = accountRepository.findByCustomerId(customerId);
        return accounts.stream().map(this::mapToDTO).toList();
    }

    @Override
    public AccountDTO updateAccount(Long id, AccountDTO accountDTO) {
        com.coding.java.LearningRESTAPIs.entity.Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        account.setAccountNumber(accountDTO.getAccountNumber());
        account.setBalance(accountDTO.getBalance());
        account.setType(accountDTO.getType());
        account.setStatus(accountDTO.getStatus());
        account = accountRepository.save(account);
        return mapToDTO(account);
    }

    @Override
    public void closeAccount(Long id) {
        com.coding.java.LearningRESTAPIs.entity.Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        account.setStatus("Closed");
        accountRepository.save(account);
    }

    @Override
    public void freezeAccount(Long id) {
        com.coding.java.LearningRESTAPIs.entity.Account account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        account.setStatus("Frozen");
        accountRepository.save(account);
    }

    @Override
    public AccountDTO getAccountByNumber(String accountNumber) {
        com.coding.java.LearningRESTAPIs.entity.Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        return mapToDTO(account);
    }
}
