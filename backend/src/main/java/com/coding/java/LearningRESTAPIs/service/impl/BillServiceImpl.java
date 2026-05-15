package com.coding.java.LearningRESTAPIs.service.impl;

import com.coding.java.LearningRESTAPIs.entity.Bill;
import com.coding.java.LearningRESTAPIs.repository.BillRepository;
import com.coding.java.LearningRESTAPIs.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BillServiceImpl implements BillService {

    @Autowired
    private BillRepository billRepository;

    @Override
    public Bill createBill(Bill bill) {
        bill.setBillDate(LocalDate.now());
        bill.setStatus("PENDING");
        bill.setReferenceNumber(UUID.randomUUID().toString().substring(0, 12));
        return billRepository.save(bill);
    }

    @Override
    public Optional<Bill> getBillById(Long id) {
        return billRepository.findById(id);
    }

    @Override
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    @Override
    public List<Bill> getBillsByAccountId(Long accountId) {
        return billRepository.findByAccountId(accountId);
    }

    @Override
    public Bill updateBill(Long id, Bill bill) {
        return billRepository.findById(id).map(existing -> {
            existing.setBillType(bill.getBillType());
            existing.setBillProvider(bill.getBillProvider());
            existing.setBillAmount(bill.getBillAmount());
            existing.setDescription(bill.getDescription());
            return billRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Bill not found"));
    }

    @Override
    public void deleteBill(Long id) {
        billRepository.deleteById(id);
    }

    @Override
    public List<Bill> getPendingBills(Long accountId) {
        return billRepository.findByAccountIdAndStatus(accountId, "PENDING");
    }

    @Override
    public void payBill(Long billId, Double amount) {
        billRepository.findById(billId).ifPresent(bill -> {
            if (bill.getBillAmount().equals(amount)) {
                bill.setStatus("PAID");
                bill.setPaidDate(LocalDate.now());
                billRepository.save(bill);
            } else {
                throw new RuntimeException("Amount mismatch");
            }
        });
    }
}
