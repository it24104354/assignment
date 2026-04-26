package com.example.demo.Controller;

import com.example.demo.Entity.Customer;
import com.example.demo.Service.CustomerService;
import com.example.demo.Service.ExcelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "*") // Allows all origins, adjust if needed
public class CustomerController {

    @Autowired
    private CustomerService service;

    @Autowired
    private ExcelService excelService;

    @GetMapping
    public List<Customer> getCustomers() {
        return service.getCustomers();
    }

    @GetMapping("/{id}")
    public Customer getCustomerById(
            @PathVariable Long id) {

        return service.getCustomerById(id);
    }

    @PostMapping
    public Customer addCustomer(
            @RequestBody Customer customer) {

        return service.addCustomer(customer);
    }

    @PutMapping
    public Customer updateCustomer(
            @RequestBody Customer customer) {

        return service.updateCustomer(customer);
    }

    @DeleteMapping("/{id}")
    public String deleteCustomer(
            @PathVariable Long id) {

        service.deleteCustomerById(id);

        return "Customer deleted";
    }

    @PostMapping("/upload")
    public String uploadExcel(
            @RequestParam("file")
            MultipartFile file)
            throws Exception {

        excelService.uploadCustomers(file);

        return "Upload successful";
    }
}