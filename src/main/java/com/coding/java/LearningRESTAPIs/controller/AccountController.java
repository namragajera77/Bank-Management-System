package com.coding.java.LearningRESTAPIs.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.coding.java.LearningRESTAPIs.dto.AccountDTO;
import com.coding.java.LearningRESTAPIs.entity.Customer;
import com.coding.java.LearningRESTAPIs.service.AccountService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    @Autowired
    private AccountService accountService;

    @PostMapping
    public AccountDTO createAccount(@RequestBody AccountDTO accountDTO) {
        return accountService.createAccount(accountDTO);
    }

    @GetMapping("/{id}")
    public AccountDTO getAccount(@PathVariable Long id) {
        return accountService.getAccountById(id);
    }

    @GetMapping("/customer/{customerId}")
    public List<AccountDTO> getAccountsByCustomer(@PathVariable Long customerId) {
        return accountService.getAccountsByCustomerId(customerId);
    }

    @PutMapping("/{id}")
    public AccountDTO updateAccount(@PathVariable Long id, @RequestBody AccountDTO accountDTO) {
        return accountService.updateAccount(id, accountDTO);
    }

    @PostMapping("/{id}/close")
    public void closeAccount(@PathVariable Long id) {
        accountService.closeAccount(id);
    }

    @PostMapping("/{id}/freeze")
    public void freezeAccount(@PathVariable Long id) {
        accountService.freezeAccount(id);
    }

    @GetMapping("/by-number/{accountNumber}")
    public AccountDTO getAccountByNumber(@PathVariable String accountNumber) {
        return accountService.getAccountByNumber(accountNumber);
    }

    @GetMapping("/current")
    public AccountDTO getCurrentAccount(HttpSession session) {
        Customer customer = (Customer) session.getAttribute("customer");
        if (customer == null) {
            throw new RuntimeException("User not logged in");
        }
        List<AccountDTO> accounts = accountService.getAccountsByCustomerId(customer.getId());
        if (accounts.isEmpty()) {
            throw new RuntimeException("No accounts found for current user");
        }
        return accounts.get(0);
    }
}
