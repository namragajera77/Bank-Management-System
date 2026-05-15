package com.coding.java.LearningRESTAPIs.repository;

import com.coding.java.LearningRESTAPIs.entity.Investment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InvestmentRepository extends JpaRepository<Investment, Long> {
    List<Investment> findByCustomerId(Long customerId);
    List<Investment> findByStatus(String status);
}
