import React from "react";
import "./ComplaintForm.css";
import { useSelector, useDispatch } from "react-redux";
import { resetComplaint } from "../../redux/complaintSlice";
import api from "../../services/api";
import { toast } from "react-toastify";

const ComplaintForm = () => {
  const complaint = useSelector((state) => state.complaint);
  const dispatch = useDispatch();

  const saveComplaint = async () => {
    try {
      await api.post("/complaints", complaint);

      toast.success("Complaint saved successfully!");

      setTimeout(() => {
        window.location.reload();
      }, 1500);

    } catch (error) {
      console.error(error);

      toast.error("Failed to save complaint.");
    }
  };

  const handleReset = () => {
    dispatch(resetComplaint());

    toast.info("Form has been reset.");

    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="complaintContainer">
      <div className="headingSection">
        <div>
          <h2>Log Customer Complaint</h2>
          <p>API & FDF Quality Assurance Module</p>
        </div>

        <button className="statusBtn">Pending Triage</button>
      </div>

      <h4 className="sectionTitle">
        1. ORIGIN & CUSTOMER DETAILS
      </h4>

      <div className="formGrid">
        <div className="formGroup">
          <label>Complaint Source</label>
          <input
            type="text"
            value={complaint.complaint_source || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Customer Name</label>
          <input
            type="text"
            value={complaint.customer_name || ""}
            readOnly
          />
        </div>
      </div>

      <h4 className="sectionTitle">
        2. PRODUCT & BATCH IDENTIFICATION
      </h4>

      <div className="formGrid">
        <div className="formGroup">
          <label>Product Name</label>
          <input
            type="text"
            value={complaint.product_name || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Product Strength</label>
          <input
            type="text"
            value={complaint.product_strength || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Batch Number</label>
          <input
            type="text"
            value={complaint.batch_number || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Manufacturing Date</label>
          <input
            type="text"
            value={complaint.manufacturing_date || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Expiry Date</label>
          <input
            type="text"
            value={complaint.expiry_date || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Quantity Affected</label>
          <input
            type="text"
            value={complaint.quantity_affected || ""}
            readOnly
          />
        </div>
      </div>

      <h4 className="sectionTitle">
        3. COMPLAINT DETAILS
      </h4>

      <div className="formGrid">
        <div className="formGroup">
          <label>Complaint Type</label>
          <input
            type="text"
            value={complaint.complaint_type || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Complaint Date</label>
          <input
            type="text"
            value={complaint.complaint_date || ""}
            readOnly
          />
        </div>
      </div>

      <div className="formGroup">
        <label>Description</label>
        <textarea
          rows="4"
          value={complaint.description || ""}
          readOnly
        />
      </div>

      <h4 className="sectionTitle">
        4. INITIAL AI ASSESSMENT
      </h4>

      <div className="formGrid">
        <div className="formGroup">
          <label>Severity</label>
          <input
            type="text"
            value={complaint.severity || ""}
            readOnly
          />
        </div>

        <div className="formGroup">
          <label>Priority</label>
          <input
            type="text"
            value={complaint.priority || ""}
            readOnly
          />
        </div>
      </div>

      <div className="formGroup">
        <label>Recommendation</label>
        <textarea
          rows="3"
          value={complaint.recommendation || ""}
          readOnly
        />
      </div>

      <div className="buttonSection">
        <button
          className="resetBtn"
          onClick={handleReset}
        >
          Reset
        </button>

        <button
          className="saveBtn"
          onClick={saveComplaint}
        >
          Save Complaint
        </button>
      </div>
    </div>
  );
};

export default ComplaintForm;