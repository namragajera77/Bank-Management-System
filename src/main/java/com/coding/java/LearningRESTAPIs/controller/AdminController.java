
package com.coding.java.LearningRESTAPIs.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.coding.java.LearningRESTAPIs.repository.CustomerRepository;

import jakarta.servlet.http.HttpSession;

@Controller
public class AdminController {
    @Autowired
    private CustomerRepository customerRepository;
    @Autowired
    private com.coding.java.LearningRESTAPIs.repository.AccountRepository accountRepository;
    @Autowired
    private com.coding.java.LearningRESTAPIs.repository.TransactionRepository transactionRepository;

    // simple admin login page
    @GetMapping("/admin/login")
    public String loginPage() {
        return "admin-login";
    }


    // handle login form POST
    @PostMapping("/admin/login")
    public String doLogin(@RequestParam String email, @RequestParam String password, HttpSession session) {
        // hard-coded admin credentials as requested
        if ("12302130501038@gcet.ac.in".equals(email) && "advjava".equals(password)) {
            session.setAttribute("admin", true);
            return "redirect:/admin/customers";
        }
        session.setAttribute("adminError", "Invalid credentials");
        return "redirect:/admin/login";
    }

    @GetMapping("/admin/customers")
    public String adminCustomersPage(HttpSession session) {
        Boolean admin = (Boolean) session.getAttribute("admin");
        if (admin == null || !admin) return "redirect:/admin/login";
        return "admin-customers";
    }


    // JSON API: list customers or search by name
    @GetMapping("/api/admin/customers")
    @ResponseBody
    public List<java.util.Map<String,Object>> listCustomers(@RequestParam(required = false) String q, HttpSession session) {
        Boolean admin = (Boolean) session.getAttribute("admin");
        if (admin == null || !admin) throw new RuntimeException("Unauthorized");
        java.util.List<com.coding.java.LearningRESTAPIs.entity.Customer> list;
        if (q == null || q.isBlank()) list = customerRepository.findAll();
        else list = customerRepository.findByNameContainingIgnoreCase(q);
        java.util.List<java.util.Map<String,Object>> out = new java.util.ArrayList<>();
        for (com.coding.java.LearningRESTAPIs.entity.Customer c : list) {
            java.util.Map<String,Object> map = new java.util.HashMap<>();
            map.put("id", c.getId());
            map.put("name", c.getName());
            map.put("email", c.getEmail());
            map.put("phone", c.getPhone());
            java.util.List<com.coding.java.LearningRESTAPIs.entity.Account> accounts = accountRepository.findByCustomerId(c.getId());
            java.util.List<java.util.Map<String,Object>> accOut = new java.util.ArrayList<>();
            for (com.coding.java.LearningRESTAPIs.entity.Account a : accounts) {
                java.util.Map<String,Object> am = new java.util.HashMap<>();
                am.put("id", a.getId());
                am.put("accountNumber", a.getAccountNumber());
                am.put("balance", a.getBalance());
                am.put("status", a.getStatus());
                accOut.add(am);
            }
            map.put("accounts", accOut);
            out.add(map);
        }
        return out;
    }

    // delete customer (and cascade will remove accounts if configured)
    @DeleteMapping("/api/admin/customers/{id}")
    @ResponseBody
    public void deleteCustomerApi(@PathVariable Long id, HttpSession session) {
        Boolean admin = (Boolean) session.getAttribute("admin");
        if (admin == null || !admin) throw new RuntimeException("Unauthorized");
        // delete transactions related to each account, then delete accounts, then the customer
        java.util.List<com.coding.java.LearningRESTAPIs.entity.Account> accounts = accountRepository.findByCustomerId(id);
        for (com.coding.java.LearningRESTAPIs.entity.Account a : accounts) {
            // find transactions involving this account and delete them
            java.util.List<com.coding.java.LearningRESTAPIs.entity.Transaction> txns = transactionRepository.findByFromAccountIdOrToAccountIdOrderByDateDesc(a.getId(), a.getId());
            if (txns != null && !txns.isEmpty()) transactionRepository.deleteAll(txns);
            accountRepository.deleteById(a.getId());
        }
        customerRepository.deleteById(id);
    }
}
