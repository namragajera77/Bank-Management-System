package com.coding.java.LearningRESTAPIs.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DashboardController {

    @Autowired
    private com.coding.java.LearningRESTAPIs.service.AccountService accountService;

    @Autowired
    private com.coding.java.LearningRESTAPIs.service.TransactionService transactionService;

    @GetMapping("/dashboard")
    public String dashboardPage(jakarta.servlet.http.HttpSession session, org.springframework.ui.Model model) {
        com.coding.java.LearningRESTAPIs.entity.Customer customer =
                (com.coding.java.LearningRESTAPIs.entity.Customer) session.getAttribute("customer");

        if (customer != null) {
            model.addAttribute("customer", customer);

            // Fetch all accounts of this customer
            java.util.List<com.coding.java.LearningRESTAPIs.dto.AccountDTO> accounts =
                    accountService.getAccountsByCustomerId(customer.getId());

            if (accounts == null || accounts.isEmpty()) {
                System.out.println("[DEBUG] No accounts found for customer " + customer.getId());
                return "redirect:/create-account";
            }

            // Enrich accounts with last transaction date
            for (com.coding.java.LearningRESTAPIs.dto.AccountDTO acc : accounts) {
                java.util.List<com.coding.java.LearningRESTAPIs.dto.TransactionDTO> txns =
                        transactionService.getTransactionsByAccountId(acc.getId());
                if (!txns.isEmpty()) {
                    acc.setLastTransactionDate(txns.get(0).getDate());
                }
            }

            // Add customer accounts to model
            model.addAttribute("accounts", accounts);

            // Compute total balance across all accounts
            java.math.BigDecimal total = accounts.stream()
                    .map(a -> a.getBalance() != null ? a.getBalance() : java.math.BigDecimal.ZERO)
                    .reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add);
            model.addAttribute("totalBalance", total);

            // Add all accounts (for transfer functionality)
            java.util.List<com.coding.java.LearningRESTAPIs.dto.AccountDTO> allAccounts =
                    accountService.getAllAccounts();
            model.addAttribute("allAccounts", allAccounts);
        }

        return "dashboard";
    }

    @GetMapping("/recent-transactions")
    public String recentTransactionsPage(jakarta.servlet.http.HttpSession session, org.springframework.ui.Model model) {
        com.coding.java.LearningRESTAPIs.entity.Customer customer =
                (com.coding.java.LearningRESTAPIs.entity.Customer) session.getAttribute("customer");

        java.util.List<com.coding.java.LearningRESTAPIs.dto.AccountDTO> accounts = new java.util.ArrayList<>();

        if (customer != null) {
            model.addAttribute("customer", customer);
            accounts = accountService.getAccountsByCustomerId(customer.getId());
        }

        java.util.Map<Long, com.coding.java.LearningRESTAPIs.dto.TransactionDTO> txnMap = new java.util.LinkedHashMap<>();
        java.util.Set<Long> viewerAccountIds =
                accounts.stream().map(a -> a.getId()).collect(java.util.stream.Collectors.toSet());

        for (Long accId : viewerAccountIds) {
            java.util.List<com.coding.java.LearningRESTAPIs.dto.TransactionDTO> txns =
                    transactionService.getTransactionsByAccountId(accId);
            for (com.coding.java.LearningRESTAPIs.dto.TransactionDTO t : txns) {
                if (t.getId() != null && !txnMap.containsKey(t.getId())) {
                    if (t.getFromAccountId() != null && t.getFromAccountId().equals(accId)) t.setType("Debit");
                    else if (t.getToAccountId() != null && t.getToAccountId().equals(accId)) t.setType("Credit");
                    else if (t.getType() == null || t.getType().isBlank()) t.setType("Credit");
                    t.setRelatedToViewer(true);
                    txnMap.put(t.getId(), t);
                }
            }
        }

        java.util.List<com.coding.java.LearningRESTAPIs.dto.TransactionDTO> recentTxns = txnMap.values().stream()
                .sorted((a, b) -> b.getDate().compareTo(a.getDate()))
                .limit(100)
                .toList();

        model.addAttribute("recentTransactions", recentTxns);

        return "recent-transactions";
    }
}
