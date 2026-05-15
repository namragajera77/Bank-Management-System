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
}
