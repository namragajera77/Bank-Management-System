package com.coding.java.LearningRESTAPIs.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {
    @GetMapping("/create-account")
    public String createAccountPage() {
        return "create-account";
    }
    @GetMapping("/main-dashboard")
    public String dashboardPage() {
        return "dashboard";
    }

    @GetMapping("/accounts")
    public String accountsPage() {
        return "accounts";
    }

    @GetMapping("/transactions")
    public String transactionsPage() {
        return "transactions";
    }
}
