package com.example.demo.Service;

import com.example.demo.Entity.Customer;
import com.example.demo.Repository.CustomerRepository;
import org.apache.poi.ss.usermodel.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@Service
public class ExcelService {

    @Autowired
    private CustomerRepository repository;

    @Transactional
    public void uploadCustomers(MultipartFile file)
            throws Exception {

        Workbook workbook =
                WorkbookFactory.create(file.getInputStream());

        Sheet sheet = workbook.getSheetAt(0);

        List<Customer> batch = new ArrayList<>();

        for (Row row : sheet) {

            if (row.getRowNum() == 0)
                continue;

            Customer customer = new Customer();

            customer.setName(
                    row.getCell(0).getStringCellValue());

            customer.setDateOfBirth(
                    row.getCell(1)
                            .getLocalDateTimeCellValue()
                            .toLocalDate());

            customer.setNic(
                    row.getCell(2).getStringCellValue());

            batch.add(customer);

            if (batch.size() == 1000) {

                repository.saveAll(batch);
                batch.clear();

            }
        }

        if (!batch.isEmpty()) {
            repository.saveAll(batch);
        }

        workbook.close();
    }
}