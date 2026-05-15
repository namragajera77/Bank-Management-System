package com.coding.java.LearningRESTAPIs.controller;

import com.coding.java.LearningRESTAPIs.entity.Bill;
import com.coding.java.LearningRESTAPIs.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bills")
public class BillController {

    @Autowired
    private BillService billService;

    @PostMapping("/add")
    public Map<String, Object> addBill(@RequestBody Bill bill) {
        try {
            Bill created = billService.createBill(bill);
            return Map.of(
                "success", true,
                "message", "Bill added successfully",
                "billId", created.getId(),
                "referenceNumber", created.getReferenceNumber()
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/account/{accountId}")
    public Map<String, Object> getBillsByAccount(@PathVariable Long accountId) {
        try {
            List<Bill> bills = billService.getBillsByAccountId(accountId);
            List<Bill> pending = billService.getPendingBills(accountId);
            Double totalPending = pending.stream()
                .mapToDouble(Bill::getBillAmount)
                .sum();
            
            return Map.of(
                "success", true,
                "bills", bills,
                "pendingBills", pending,
                "totalPendingAmount", totalPending,
                "count", bills.size()
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @PostMapping("/{billId}/pay")
    public Map<String, Object> payBill(@PathVariable Long billId, @RequestBody Map<String, Double> payload) {
        try {
            Double amount = payload.get("amount");
            billService.payBill(billId, amount);
            return Map.of(
                "success", true,
                "message", "Bill paid successfully"
            );
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }

    @GetMapping("/{billId}")
    public Map<String, Object> getBillDetails(@PathVariable Long billId) {
        try {
            return billService.getBillById(billId)
                .map(bill -> Map.of("success", true, "bill", (Object) bill))
                .orElse(Map.of("success", false, "message", "Bill not found"));
        } catch (Exception e) {
            return Map.of("success", false, "message", e.getMessage());
        }
    }
}
