import React from "react";
import "./Layout.css";

import ComplaintForm from "../ComplaintForm/ComplaintForm";
import AIAssistant from "../AIAssistant/AIAssistant";
import ComplaintTable from "../ComplaintTable/ComplaintTable";
import Dashboard from "../Dashboard/Dashboard";

const Layout = () => {
  return (
    <>
      <div className="layoutContainer">

        <div className="leftSection">
          <ComplaintForm />
        </div>

        <div className="rightSection">
          <AIAssistant />
        </div>

      </div>

      {/* Dashboard */}

      <Dashboard />

      {/* Saved Complaints */}

      <ComplaintTable />

    </>
  );
};

export default Layout;