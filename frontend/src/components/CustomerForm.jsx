import React, { useState } from "react";
import API from "../services/api";

function CustomerForm() {
  const [customer, setCustomer] = useState({
    name: "",
    dateOfBirth: "",
    nic: ""
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/", customer);

      alert("Customer added");

      setCustomer({
        name: "",
        dateOfBirth: "",
        nic: ""
      });
    } catch (error) {
      alert("Error adding customer");
    }
  };

  return (
    <div>
      <h2>Add Customer</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={customer.name}
          onChange={handleChange}
          required
        />

        <br />

        <input
          type="date"
          name="dateOfBirth"
          value={customer.dateOfBirth}
          onChange={handleChange}
          required
        />

        <br />

        <input
          name="nic"
          placeholder="NIC"
          value={customer.nic}
          onChange={handleChange}
          required
        />

        <br />

        <button type="submit">
          Add Customer
        </button>
      </form>
    </div>
  );
}

export default CustomerForm;