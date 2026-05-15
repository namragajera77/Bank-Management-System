package com.coding.java.LearningRESTAPIs.service;

import com.coding.java.LearningRESTAPIs.entity.Bill;
import java.util.List;
import java.util.Optional;

public interface BillService {
    Bill createBill(Bill bill);
    Optional<Bill> getBillById(Long id);
    List<Bill> getAllBills();
    List<Bill> getBillsByAccountId(Long accountId);
    Bill updateBill(Long id, Bill bill);
    void deleteBill(Long id);
    List<Bill> getPendingBills(Long accountId);
    void payBill(Long billId, Double amount);
}
