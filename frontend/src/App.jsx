import React from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";
import UploadExcel from "./components/UploadExcel";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Management System</h1>

      <CustomerForm />

      <UploadExcel />

      <CustomerList />
    </div>
  );
}

export default App;