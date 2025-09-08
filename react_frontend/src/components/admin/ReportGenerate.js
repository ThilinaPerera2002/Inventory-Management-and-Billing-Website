import React, { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import ReportPDF from "./ReportPDF";

function ReportGenerate() {
  const [lowStock, setLowStock] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [noBills, setNoBills] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  

  //Low stock Table
  useEffect(() => {
    //const token = localStorage.getItem("token");
    axios
      .get("/api/low-stock")
      //{headers: { Authorization: `Bearer ${token}` },})
      .then((res) => setLowStock(res.data));
  }, []);

  //All Product
  useEffect(() => {
    axios
      .get("/api/all-products")
      .then((res) => setTotalProducts(res.data.total_products));
  }, []);

  //no of bills
  useEffect(() => {
    axios.get("/api/no-bills").then((res) => setNoBills(res.data.no_Bills));
  }, []);

  //total sales
  useEffect(() => {
    axios
      .get("/api/total-sales")
      .then((res) => setTotalSales(res.data.total_sales));
  }, []);



  //report generation
  const [reportData, setReportData] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [topSellingOnly, setTopSellingOnly] = useState(false);
  const [includeZeroSales, setIncludeZeroSales] = useState(false);

  const reportRef = useRef(); //For capturing report table div

  // Get all categories for filter
  useEffect(() => {
    axios.get("/api/all-category").then((res) => 
      setCategories(res.data.category));
  }, []);

  // Generate Report
  const handleGenerateReport = () => {
    axios
      .get("/api/report-generate", {
        params: {
          start_date: startDate,
          end_date: endDate,
          stock_type: stockFilter,
          category_id: categoryId,
          top_selling_only: topSellingOnly,
          include_zero_sales: includeZeroSales,
        },
      })
      .then((res) => setReportData(res.data.products));
  };

  // Generate PDF using jsPDF + html2canvas
  const handleDownloadPDF = () => {
    if (reportData.length === 0) {
      alert("No report data to export!");
      return;
    }

    const input = reportRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("report.pdf");
    });
  };



  return (
    <div className="container px-4">
      <h3 className="pt-2">Report Generate</h3>
      <div className="containe p-3">
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card text-center bg-primary text-white">
              <div className="card-body">
                <h6>TOTAL PRODUCTS</h6>
                <h4>{totalProducts}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center bg-danger text-white">
              <div className="card-body">
                <h6>LOW STOCK ITEMS</h6>
                <h4>{lowStock.length}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center bg-success text-white">
              <div className="card-body">
                <h6>TOTAL SALES</h6>
                <h4>Rs : {totalSales}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center bg-info text-white">
              <div className="card-body">
                <h6>NUMBER OF BILLS</h6>
                <h4>{noBills}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="row mb-3 px-3">
        <div className="col-md-3 mb-2">
          <input
            type="date"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <select
            className="form-control"
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="low">Low Stock</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>

        <div className="col-md-3 mb-2">
          <select
            className="form-control"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}>

            <option value="">All Categories</option>
            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
          </select>
        </div>

        <div className="form-check mt-2">
  <input
    className="form-check-input"
    type="checkbox"
    id="includeZeroSales"
    checked={includeZeroSales}
    onChange={(e) => setIncludeZeroSales(e.target.checked)}
  />
  <label className="form-check-label" htmlFor="includeZeroSales">
    Include Zero Sales
  </label>
</div>

<div className="form-check mt-2">
  <input
    className="form-check-input"
    type="checkbox"
    id="topSellingOnly"
    checked={topSellingOnly}
    onChange={(e) => setTopSellingOnly(e.target.checked)}
  />
  <label className="form-check-label" htmlFor="topSellingOnly">
    Top Selling Only
  </label>
</div>


      </div>
      
      <div className="mb-2 text-end px-3">
        <button className="btn btn-primary me-2" onClick={handleGenerateReport}>Generate Report</button>
        <button className="btn btn-outline-success me-2" onClick={handleDownloadPDF}>Export as PDF</button>
      </div>


            {/* Report Table */}
      <div ref={reportRef} className="mx-3 pt-2">
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Total Sold</th>
            </tr>
          </thead>
          <tbody>
            {reportData.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No data found
                </td>
              </tr>
            ) : (
              reportData.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.category?.name}</td>
                  <td>{item.qty}</td>
                  <td>{item.selling_price}</td>
                  <td>{item.total_sold ?? 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div ref={reportRef} style={{ visibility: "hidden", height: 0, overflow: "hidden" }}>
          <ReportPDF reportData={reportData} startDate={startDate} endDate={endDate} />
        </div>

      </div>
    </div>
  );
}

export default ReportGenerate;
