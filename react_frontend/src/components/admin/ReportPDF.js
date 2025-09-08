import React from "react";

function ReportPDF({ reportData, startDate, endDate }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", color: "#000" }}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>Sales Report</h2>
      <p><strong>From:</strong> {startDate || "N/A"} &nbsp; <strong>To:</strong> {endDate || "N/A"}</p>
      
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
        fontSize: "14px"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Product</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Qty</th>
            <th style={thStyle}>Unit Price</th>
            <th style={thStyle}>Total Sold</th>
          </tr>
        </thead>
        <tbody>
          {reportData.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", padding: "10px" }}>No data available</td>
            </tr>
          ) : (
            reportData.map((item, index) => (
              <tr key={item.id}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{item.name}</td>
                <td style={tdStyle}>{item.category?.name || "-"}</td>
                <td style={tdStyle}>{item.qty}</td>
                <td style={tdStyle}>Rs {item.selling_price}</td>
                <td style={tdStyle}>{item.total_sold ?? 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <p style={{ marginTop: "30px", fontStyle: "italic", fontSize: "12px", color: "#555" }}>
        *This report was system-generated and may not require a signature.
      </p>
    </div>
  );
}

const thStyle = {
  border: "1px solid #ccc",
  padding: "8px",
  textAlign: "left",
  fontWeight: "bold"
};

const tdStyle = {
  border: "1px solid #ccc",
  padding: "8px",
};

export default ReportPDF;
