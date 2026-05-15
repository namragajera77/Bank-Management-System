
package com.coding.java.LearningRESTAPIs.controller;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import com.coding.java.LearningRESTAPIs.dto.CustomerDTO;
import com.coding.java.LearningRESTAPIs.service.CustomerService;

import jakarta.servlet.http.HttpSession;

@Controller
public class AuthController {

    @PostMapping("/api/auth/logout")
    @ResponseBody
    public Map<String, Object> logoutApi(HttpSession session) {
        session.invalidate();
        return Map.of("success", true, "message", "Logged out successfully");
    }

    @PostMapping("/api/auth/login")
    @ResponseBody
    public Map<String, Object> login(@RequestBody Map<String, String> loginData) {
        String email = loginData.get("email");
        String password = loginData.get("password");
        com.coding.java.LearningRESTAPIs.entity.Customer customer = customerService.getCustomerByEmail(email);
        if (customer != null && customer.getPassword().equals(password)) {
            org.springframework.web.context.request.RequestAttributes reqAttr = org.springframework.web.context.request.RequestContextHolder.getRequestAttributes();
            if (reqAttr instanceof org.springframework.web.context.request.ServletRequestAttributes) {
                org.springframework.web.context.request.ServletRequestAttributes sra = (org.springframework.web.context.request.ServletRequestAttributes) reqAttr;
                jakarta.servlet.http.HttpSession session = sra.getRequest().getSession();
                session.setAttribute("userEmail", email);
                session.setAttribute("customer", customer);
            }
            return Map.of("success", true, "message", "Login successful");
        } else {
            return Map.of("success", false, "message", "Invalid credentials");
        }
    }

    @GetMapping("/api/auth/me")
    @ResponseBody
    public CustomerDTO currentCustomer(HttpSession session) {
        com.coding.java.LearningRESTAPIs.entity.Customer customer =
                (com.coding.java.LearningRESTAPIs.entity.Customer) session.getAttribute("customer");
        if (customer == null) {
            throw new RuntimeException("User not logged in");
        }

        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setEmail(customer.getEmail());
        dto.setPhone(customer.getPhone());
        dto.setAddress(customer.getAddress());
        return dto;
    }

    @Autowired
    private CustomerService customerService;
    @PostMapping("/api/register")
    
    @ResponseBody
    public CustomerDTO registerCustomer(@RequestBody CustomerDTO customerDTO) {
        return customerService.createCustomer(customerDTO);
    }
}
