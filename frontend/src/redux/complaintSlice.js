import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaint_source: "",
  customer_name: "",
  product_name: "",
  product_strength: "",
  batch_number: "",
  manufacturing_date: "",
  expiry_date: "",
  quantity_affected: "",
  complaint_type: "",
  complaint_date: "",
  description: "",
  severity: "",
  priority: "",
  recommendation: "",
};

const complaintSlice = createSlice({
  name: "complaint",

  initialState,

  reducers: {
    setComplaint(state, action) {
      return {
        ...state,
        ...action.payload,
      };
    },

    resetComplaint() {
      return initialState;
    },
  },
});

export const { setComplaint, resetComplaint } =
  complaintSlice.actions;

export default complaintSlice.reducer;