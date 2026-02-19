package com.coding.java.LearningRESTAPIs.repository;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.coding.java.LearningRESTAPIs.entity.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByFromAccountIdOrToAccountIdOrderByDateDesc(Long fromAccountId, Long toAccountId);
    List<Transaction> findAllByOrderByDateDesc(Pageable pageable);
}
