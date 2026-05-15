package com.coding.java.LearningRESTAPIs.service;

import java.util.List;

import com.coding.java.LearningRESTAPIs.dto.CustomerDTO;

public interface CustomerService {
    CustomerDTO createCustomer(CustomerDTO customerDTO);
    CustomerDTO getCustomerById(Long id);
    List<CustomerDTO> getAllCustomers();
    CustomerDTO updateCustomer(Long id, CustomerDTO customerDTO);
    void deleteCustomer(Long id);
    com.coding.java.LearningRESTAPIs.entity.Customer getCustomerByEmail(String email);
}
