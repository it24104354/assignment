import React, { useEffect, useState } from "react";
import API from "../services/api";

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    const res = await API.get("/");
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const deleteCustomer = async (id) => {
    await API.delete(`/${id}`);
    fetchCustomers();
  };

  const updateCustomer = async () => {
    await API.put("/", editingCustomer);
    setEditingCustomer(null);
    fetchCustomers();
  };

  return (
    <div>
      <h2>Customer List</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>DOB</th>
            <th>NIC</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.dateOfBirth}</td>
              <td>{c.nic}</td>

              <td>
                <button onClick={() => setEditingCustomer(c)}>
                  Update
                </button>

                <button onClick={() => deleteCustomer(c.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* UPDATE FORM */}
      {editingCustomer && (
        <div style={{ marginTop: "20px" }}>
          <h3>Update Customer</h3>

          <input
            placeholder="Name"
            value={editingCustomer.name}
            onChange={(e) =>
              setEditingCustomer({
                ...editingCustomer,
                name: e.target.value
              })
            }
          />

          <br />

          <input
            type="date"
            value={editingCustomer.dateOfBirth}
            onChange={(e) =>
              setEditingCustomer({
                ...editingCustomer,
                dateOfBirth: e.target.value
              })
            }
          />

          <br />

          <input
            placeholder="NIC"
            value={editingCustomer.nic}
            onChange={(e) =>
              setEditingCustomer({
                ...editingCustomer,
                nic: e.target.value
              })
            }
          />

          <br />

          <button onClick={updateCustomer}>
            Save
          </button>

          <button onClick={() => setEditingCustomer(null)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default CustomerList;