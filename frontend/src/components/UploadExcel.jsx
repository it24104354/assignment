import React, { useState } from "react";
import API from "../services/api";

function UploadExcel() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Select file first");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {
      await API.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert("Upload successful");
    } catch (error) {
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h2>Bulk Upload Customers</h2>

      <input
        type="file"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button onClick={handleUpload}>
        Upload Excel
      </button>
    </div>
  );
}

export default UploadExcel;