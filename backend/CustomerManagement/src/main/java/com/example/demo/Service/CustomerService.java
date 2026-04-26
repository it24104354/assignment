package com.example.demo.Service;

import com.example.demo.Entity.Customer;
import com.example.demo.Repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository repository;

    public List<Customer> getCustomers() {
        return repository.findAll();
    }

    public Customer getCustomerById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));
    }

    public Customer addCustomer(Customer customer) {

        if (repository.findByNic(customer.getNic()).isPresent()) {
            throw new RuntimeException("NIC already exists");
        }

        return repository.save(customer);
    }

    public Customer updateCustomer(Customer customer) {

        return repository.save(customer);
    }

    public void deleteCustomerById(Long id) {

        repository.deleteById(id);
    }
}