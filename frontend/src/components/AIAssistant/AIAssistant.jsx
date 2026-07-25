import React, { useState } from "react";
import "./AIAssistant.css";
import { FiUploadCloud, FiSend } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useRef } from "react";

import api from "../../services/api";
import { setComplaint } from "../../redux/complaintSlice";

const AIAssistant = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const fileInputRef = useRef(null);

  const dispatch = useDispatch();

  const sendComplaint = async () => {
    if (!message.trim()) {
      toast.warning("Please enter a complaint.");
      return;
    }

    try {
      setLoading(true);
      setCompleted(false);

      const response = await api.post("/chat", {
        message,
      });

      dispatch(setComplaint(response.data));

      setMessage("");
      setCompleted(true);

      toast.success("Complaint extracted successfully!");
    } catch (error) {
      console.error(error);

      toast.error("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = async (event) => {
  const file = event.target.files[0];

  if (!file) return;

  try {
    setLoading(true);
    setCompleted(false);

    // Step 1: Upload file
    const uploadResponse = await api.post(
      "/upload",
      (() => {
        const formData = new FormData();
        formData.append("file", file);
        return formData;
      })(),
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // Step 2: Send extracted text to AI
    const chatResponse = await api.post("/chat", {
      message: uploadResponse.data.text,
    });

    dispatch(setComplaint(chatResponse.data));

    setCompleted(true);

    toast.success("Complaint extracted successfully!");

  } catch (error) {
    console.error(error);
    toast.error("Failed to process file.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="assistantContainer">
      <div className="assistantHeader">
        <h2>AI Complaint Assistant</h2>
        <span className="betaBadge">BETA</span>
      </div>

      <div 
        className="uploadBox"
        onClick={() => fileInputRef.current.click()}
      >
        <FiUploadCloud size={40} />
        <p>Drag & Drop Complaint Document</p>
        <span>or click to browse</span>

        <input
          type="file"
          accept=".pdf,.docx,.txt"
          ref={fileInputRef}
          onChange={uploadFile}
          hidden
         />
      </div>
      

      <div className="orText">OR</div>

      

      <div className="supportBox">
        Supported formats:
        <strong> PDF, DOCX, TXT, EML</strong>
        <br />
        Max file size: 10 MB
      </div>

      <div className="progressSection">
        <div className="progressHeader">
          <span>Extraction Progress</span>

          <span>
            {loading
              ? "Processing..."
              : completed
              ? "100%"
              : "0%"}
          </span>
        </div>

        <div className="progressBar">
          <div
            className="progressFill"
            style={{
              width: loading
                ? "60%"
                : completed
                ? "100%"
                : "0%",
            }}
          ></div>
        </div>

        <p className="progressText">
          {loading
            ? "Extracting complaint..."
            : completed
            ? "Complaint extracted successfully!"
            : "Waiting for complaint..."}
        </p>
      </div>

      <div className="assistantCard">
        Upload a complaint document or paste complaint text.
        AI will automatically extract information and populate
        the complaint form.
      </div>

      <div className="chatSection">
        <textarea
          placeholder="Paste the customer complaint here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading}
        />

        <button
          className="sendButton"
          onClick={sendComplaint}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="spinner"></div>
              Processing...
            </>
          ) : (
            <>
              <FiSend />
              Send
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;