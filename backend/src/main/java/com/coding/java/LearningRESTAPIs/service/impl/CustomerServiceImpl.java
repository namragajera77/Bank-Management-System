package com.coding.java.LearningRESTAPIs.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coding.java.LearningRESTAPIs.dto.CustomerDTO;
import com.coding.java.LearningRESTAPIs.repository.CustomerRepository;
import com.coding.java.LearningRESTAPIs.service.CustomerService;

@Service
public class CustomerServiceImpl implements CustomerService {
    @Override
    public com.coding.java.LearningRESTAPIs.entity.Customer getCustomerByEmail(String email) {
        return customerRepository.findByEmail(email).orElse(null);
    }
    @Autowired
    private CustomerRepository customerRepository;

    private CustomerDTO mapToDTO(com.coding.java.LearningRESTAPIs.entity.Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setEmail(customer.getEmail());
        dto.setPhone(customer.getPhone());
        dto.setAddress(customer.getAddress());
        return dto;
    }

    private com.coding.java.LearningRESTAPIs.entity.Customer mapToEntity(CustomerDTO dto) {
    com.coding.java.LearningRESTAPIs.entity.Customer customer = new com.coding.java.LearningRESTAPIs.entity.Customer();
    customer.setId(dto.getId());
    customer.setName(dto.getName());
    customer.setEmail(dto.getEmail());
    customer.setPassword(dto.getPassword());
    customer.setPhone(dto.getPhone());
    customer.setAddress(dto.getAddress());
    return customer;
    }

    @Override
    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        if (customerDTO.getPassword() == null || customerDTO.getPassword().trim().length() < 4) {
            throw new IllegalArgumentException("Password must be at least 4 characters and not blank.");
        }
        com.coding.java.LearningRESTAPIs.entity.Customer customer = mapToEntity(customerDTO);
        customer = customerRepository.save(customer);
        return mapToDTO(customer);
    }

    @Override
    public CustomerDTO getCustomerById(Long id) {
        com.coding.java.LearningRESTAPIs.entity.Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        return mapToDTO(customer);
    }

    @Override
    public List<CustomerDTO> getAllCustomers() {
        List<com.coding.java.LearningRESTAPIs.entity.Customer> customers = customerRepository.findAll();
        return customers.stream().map(this::mapToDTO).toList();
    }

    @Override
    public CustomerDTO updateCustomer(Long id, CustomerDTO customerDTO) {
        com.coding.java.LearningRESTAPIs.entity.Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        customer.setName(customerDTO.getName());
        customer.setEmail(customerDTO.getEmail());
        customer.setPhone(customerDTO.getPhone());
        customer.setAddress(customerDTO.getAddress());
        customer = customerRepository.save(customer);
        return mapToDTO(customer);
    }

    @Override
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }
}
