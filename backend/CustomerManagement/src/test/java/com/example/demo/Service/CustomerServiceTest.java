package com.example.demo.Service;

import com.example.demo.Entity.Customer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDate;

import static org.hibernate.validator.internal.util.Contracts.assertNotNull;

@SpringBootTest
class CustomerServiceTest {

    @Autowired
    private CustomerService service;

    @Test
    void testCreateCustomer() {

        Customer customer = new Customer();

        customer.setName("John");

        customer.setDateOfBirth(
                LocalDate.of(2000, 1, 1));

        customer.setNic("123456789V");

        Customer saved =
                service.addCustomer(customer);

        assertNotNull(saved.getId());
    }
}