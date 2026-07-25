import React, { useEffect, useState } from "react";
import "./ComplaintTable.css";
import api from "../../services/api";
import { toast } from "react-toastify";

const ComplaintTable = () => {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await api.get("/complaints");
      setComplaints(response.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
      toast.error("Failed to fetch complaints");
    }
  };

 const deleteComplaint = async () => {
  try {
    await api.delete(`/complaints/${deleteId}`);

    toast.success("Complaint deleted successfully!");

    fetchComplaints();

    setShowDeleteModal(false);
    setDeleteId(null);
  } catch (error) {
    console.error(error);
    toast.error("Failed to delete complaint.");
  }
};
  

  const filteredComplaints = complaints.filter(
    (item) =>
      item.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      item.product_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tableContainer">
      <div className="tableHeader">
        <h2>Saved Complaints</h2>

        <input
          type="text"
          className="searchInput"
          placeholder="🔍 Search by customer or product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Severity</th>
            <th>Priority</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredComplaints.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>

              <td>{item.customer_name}</td>

              <td>{item.product_name}</td>

              <td>
                <span
                  className={`badge severity ${item.severity.toLowerCase()}`}
                >
                  {item.severity}
                </span>
              </td>

              <td>
                <span
                  className={`badge priority ${item.priority.toLowerCase()}`}
                >
                  {item.priority}
                </span>
              </td>

              <td>{item.complaint_date}</td>

              <td className="actionButtons">
                <button
                  className="viewBtn"
                  onClick={() => setSelectedComplaint(item)}
                >
                  👁 View
                </button>

                <button
  className="deleteBtn"
  onClick={() => {
    setDeleteId(item.id);
    setShowDeleteModal(true);
  }}
>
  🗑 Delete
</button>
               
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= MODAL ================= */}

      {selectedComplaint && (
        <div className="modalOverlay">
          <div className="modal">
            <div className="modalHeader">
              <h2>Complaint Details</h2>

              <button
                className="closeIcon"
                onClick={() => setSelectedComplaint(null)}
              >
                ✕
              </button>
            </div>

            <div className="detailRow">
              <strong>Complaint Source</strong>
              <span>{selectedComplaint.complaint_source}</span>
            </div>

            <div className="detailRow">
              <strong>Customer Name</strong>
              <span>{selectedComplaint.customer_name}</span>
            </div>

            <div className="detailRow">
              <strong>Product Name</strong>
              <span>{selectedComplaint.product_name}</span>
            </div>

            <div className="detailRow">
              <strong>Strength</strong>
              <span>{selectedComplaint.product_strength}</span>
            </div>

            <div className="detailRow">
              <strong>Batch Number</strong>
              <span>{selectedComplaint.batch_number}</span>
            </div>

            <div className="detailRow">
              <strong>Manufacturing Date</strong>
              <span>{selectedComplaint.manufacturing_date}</span>
            </div>

            <div className="detailRow">
              <strong>Expiry Date</strong>
              <span>{selectedComplaint.expiry_date}</span>
            </div>

            <div className="detailRow">
              <strong>Complaint Type</strong>
              <span>{selectedComplaint.complaint_type}</span>
            </div>

            <div className="detailRow">
              <strong>Complaint Date</strong>
              <span>{selectedComplaint.complaint_date}</span>
            </div>

            <div className="detailRow">
              <strong>Severity</strong>

              <span
                className={`badge severity ${selectedComplaint.severity.toLowerCase()}`}
              >
                {selectedComplaint.severity}
              </span>
            </div>

            <div className="detailRow">
              <strong>Priority</strong>

              <span
                className={`badge priority ${selectedComplaint.priority.toLowerCase()}`}
              >
                {selectedComplaint.priority}
              </span>
            </div>

            <div className="textSection">
              <h3>Description</h3>

              <p>{selectedComplaint.description}</p>
            </div>

            <div className="textSection">
              <h3>Recommendation</h3>

              <p>{selectedComplaint.recommendation}</p>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
  <div className="modalOverlay">
    <div className="deleteModal">

      <h2>Delete Complaint</h2>

      <p>
        Are you sure you want to delete this complaint?
      </p>

      <div className="deleteButtons">

        <button
          className="cancelBtn"
          onClick={() => {
            setShowDeleteModal(false);
            setDeleteId(null);
          }}
        >
          Cancel
        </button>

        <button
          className="confirmDeleteBtn"
          onClick={deleteComplaint}
        >
          Delete
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  );
};

export default ComplaintTable;