import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import swal from 'sweetalert';


function ViewProduct(){

        const[loading,setLoading]=useState(true);
        const[viewProduct,setProduct]=useState(true);
        const [categories, setCategories] = useState([]);
        
        const [searchResults, setSearchResults] = useState([]);
        const [filteredResults, setFilteredResults] = useState([]);
        const [searching, setSearching] = useState(false);
        const [filtering, setFiltering] = useState(false);
        const [selectedFilter, setSelectedFilter] = useState("");

        const [selectedProduct, setSelectedProduct] = useState(null);
        const [showModal, setShowModal] = useState(false);



        const [filters, setFilters] = useState({
            query: "",
            min_price: "",
            max_price: "",
            category_id: ""
        });

        //clear input field
        const [searchInputs, setSearchInputs] = useState({
            query: "",
            min_price: "",
            max_price: "",
            });
        
        //delete item
        const deleteProduct=(e,id)=>{
            e.preventDefault();
    
            const thisClicked=e.currentTarget;
            thisClicked.innerText="Deleting";
    
            axios.delete(`api/delete-product/${id}`).then(res=>{
                if(res.data.status===200)
                {
                    swal('Success',res.data.message,"success");
                    thisClicked.closest("tr").remove();
                }
                else if(res.data.status===400)
                {
                    swal('Success',res.data.message,"success");
                    thisClicked.innerText="Delete";
                }
            })
        }


        //product table display
        useEffect(()=>{

            document.title="View Product";

            axios.get('/api/view-product').then(res=>{
                //console.log(res.data.category);
                if(res.status===200)
                {
                    setProduct(res.data.products)
                }
                setLoading(false);
            });
        },[]);

        //dropdown show category
        useEffect(() => {
        axios.get('/api/view-category')
            .then(res => setCategories(res.data.category))
            .catch(err => console.error(err));
        }, []);


        const handleChange = (e) => {
        const { name, value } = e.target;
        setSearchInputs({ ...searchInputs, [name]: value });
        };

        const handleSearch = () => {
            setSearching(true);
            setFiltering(false);
            const updatedFilters = {
                query: searchInputs.query,
                min_price: searchInputs.min_price,
                max_price: searchInputs.max_price,
            };
            axios
                .get("/api/search", { params: updatedFilters })
                .then((res) => {
                    setSearchResults(res.data);
                })
                .catch((err) => console.error("Search error:", err));
        };

        const handleFilter = (e) => {
            const value = e.target.value;
            if (!value) return;
            setFiltering(true);
            setSearching(false);

            // Sort options
            if (value === "minmax" || value === "maxmin") {
                axios.get("/api/filter-price", { params: { sort: value } })
                    .then((res) => setFilteredResults(res.data))
                    .catch((err) => console.error("Sort error:", err));
            } else {
                // Category filter
                axios.get("/api/filter-product", { params: { category_id: value } })
                    .then((res) => setFilteredResults(res.data))
                    .catch((err) => console.error("Filter error:", err));
            }
        };

        let display_Productdata = "";

        const productList = searching ? searchResults : viewProduct;

        //loading animation
        if (loading) 
        {
            return (
                <div className="d-flex justify-content-center align-items-center vh-100">
                <div 
                    className="spinner-border text-info"
                    style={{ width: '5rem', height: '5rem' }}
                ></div>
                </div>
            );
            }

        else
        {
                display_Productdata=
                productList.map( (item) => {
                return(
                        <tr key={item.id}>
                            <td>{item.category?.name || '-'}</td>
                            <td>{item.brand}</td>
                            <td>{item.name}</td>
                            <td className="text-end">Rs: {item.selling_price}</td>
                            <td className="text-center"><img src={`http://localhost:8000/${item.image}`} width="60px" alt={item.name}/></td>
                            <td>{item.qty}</td>
                            <td><button className="btn btn-primary btn-sm" 
                            onClick={() => {
                                setSelectedProduct(item);
                                setShowModal(true);
                            }}>
                            <i class="fa-solid fa-eye"></i></button></td>

                            {localStorage.getItem("auth_role") === "admin" && <td>
                                <a href={`edit-product/${item.id}`} className="btn btn-success btn-sm"><i class="fa-solid fa-pen-to-square"></i></a>
                            </td>}
                            
                            {localStorage.getItem("auth_role") === "admin" && <td>
                                {/*ProdStatus*/}
                                <button type="button" onClick={(e)=>deleteProduct(e,item.id)} className="btn btn-danger btn-sm"><i class="fa-solid fa-trash"></i></button>
                            </td>}
                            
                        </tr>
                        )
                    });
            /*});*/
        }


    return(
        <div className="container p-3 px-5">
            <div className="card mt-4">
                <div className="card-header">
                    <h4 className="p-2">View Product
                        {localStorage.getItem("auth_role") === "admin" && 
                        <a href="/admin/add-product" className="btn btn-primary btn-sm float-end"><i class="fa-solid fa-plus"></i> Add Product</a>
                    } 
                    </h4>

                    <div className="d-flex justify-content-between align-items-center mb-2">
                        {/* Search Input */}
                        <div className="input-group">
                            <input className="form-control form-control-sm" value={searchInputs.query} style={{ maxWidth: 100 + 'px' }} name="query" onChange={handleChange} type="text" placeholder="Search Name or Brand" />
                            <input className="form-control form-control-sm" value={searchInputs.min_price} style={{ maxWidth: 100 + 'px' }} name="min_price" onChange={handleChange} type="number" placeholder="Min Price" />
                            <input className="form-control form-control-sm" value={searchInputs.max_price} style={{ maxWidth: 100 + 'px' }} name="max_price" onChange={handleChange} type="number" placeholder="Max Price" />

                            <button onClick={handleSearch} className="btn btn-primary" type="button">
                                <i className="fas fa-search"></i>
                            </button>
                            <button onClick={() => {
                                setSearching(false);
                                setFiltering(false);
                                setSearchResults([]);
                                setFilteredResults([]);
                                setSearchInputs({ query: "", min_price: "", max_price: "" });
                                setSelectedFilter(""); //reset dropdown
                            }} className="btn btn-danger" type="button"><i class="fa-solid fa-circle-xmark"></i></button>
                        </div>
                        
                            
                        <select className="form-select ms-3"  
                        style={{ maxWidth: "200px" }} 
                        value={selectedFilter}
                        onChange={(e) => {
                            const value = e.target.value;
                            setSelectedFilter(value); // track selected value

                            if (value === "") {
                            // Reset if "Filter" is selected again
                            setFiltering(false);
                            setFilteredResults([]);
                            } else {
                            handleFilter(e);
                            }
                        }}>
                            <option value="">Filters </option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                            <option value="minmax">Price Min to Max</option>
                            <option value="maxmin">Price Max to Min</option>
                        </select>
                    
                    </div>
                    
                </div>

                {showModal && selectedProduct && (
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Product Details</h5>
                                    <button type="button" className="btn-close text-bg-danger" onClick={() => setShowModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <p><strong>Name:</strong> {selectedProduct.name}</p>
                                    <p><strong>Brand:</strong> {selectedProduct.brand}</p>
                                    <p><strong>Category:</strong> {selectedProduct.category?.name || "-"}</p>
                                    <p><strong>Price:</strong> Rs: {selectedProduct.selling_price}</p>
                                    <p><strong>Qty:</strong> {selectedProduct.qty}</p>
                                    <img className="d-block mx-auto" src={`http://localhost:8000/${selectedProduct.image}`} width="40%" alt={selectedProduct.name} />
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


                <div className="card-body">
                    {searching ? (
                        <>
                            <h5>🔍 Search Results</h5>
                            <table className="table table-bordered table-striped">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Brand</th>
                                        <th>Selling Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {searchResults.length > 0 ? searchResults.map(item => (
                                        <tr key={item.id}>
                                            <td>{item.name}</td>
                                            <td>{item.brand}</td>
                                            <td>Rs: {item.selling_price}</td>
                                        </tr>
                                    )) : <tr><td colSpan="3">No results found</td></tr>}
                                </tbody>
                            </table>
                        </>
                    ) : filtering ? (
                        <>
                            <h5>📂 Filtered Results</h5>
                            <table className="table table-bordered table-striped">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Brand</th>
                                        <th>Name</th>
                                        <th>Selling Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredResults.length > 0 ? filteredResults.map(item => (
                                        <tr key={item.id}>
                                            <td>{item.category?.name || "-"}</td>
                                            <td>{item.brand}</td>
                                            <td>{item.name}</td>
                                            <td>Rs: {item.selling_price}</td>
                                        </tr>
                                    )) : <tr><td colSpan="4">No results found</td></tr>}
                                </tbody>
                            </table>
                        </>
                    ) : (
                        <div style={{ maxHeight: "276px", overflowY: "auto" }}>
                        <table className="table table-bordered table-striped">
                            <thead>
                                <tr>
                                    <th>Category Name</th>
                                    <th>Brand</th>
                                    <th>Product Name</th>
                                    <th>Selling Price</th>
                                    <th>Image</th>
                                    <th>Quantity</th>
                                    <th>View</th>
                                    {localStorage.getItem("auth_role") === "admin" && <th>Edit</th>}
                                    {localStorage.getItem("auth_role") === "admin" && <th>Delete</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {display_Productdata}
                            </tbody>
                        </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}


export default ViewProduct;