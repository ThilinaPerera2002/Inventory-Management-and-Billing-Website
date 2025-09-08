import axios from "axios";
import { useEffect, useState } from "react";
import swal from 'sweetalert';

function POS() {

  //Load Product Table
const [loading, setLoading] = useState(true);
const [viewProduct, setProduct] = useState([]);

useEffect(() => {
    document.title = "View Product";
    axios.get('/api/view-product').then(res => {
    if (res.status === 200) 
    {
        setProduct(res.data.products);
    }
    setLoading(false);
    });
}, []);


  // Live Date/Time
const [date, setDate] = useState(new Date().toLocaleString());

useEffect(() => {
    const intervalId = setInterval(() => {
    setDate(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(intervalId);
}, []);


  // Customer Form Inputs
const [customerName, setCustomerName] = useState('');
const [email, setEmail] = useState('');
const [contact, setContact] = useState('');


  //Billing & Product Adding
const [selectedProduct, setSelectedProduct] = useState({});
const [quantity, setQuantity] = useState(0);
const [billing, setBilling] = useState([]);
const [showPopup, setShowPopup] = useState(false);

  //Add Product to Bill
const handleAddProduct = () => 
    {
    if (!selectedProduct.id || quantity <= 0) 
    {
    swal("Warning", "Please select a product and valid quantity", "warning");
    return;
    }

    if (quantity > selectedProduct.qty) 
    {
    swal("Error", "Selected quantity exceeds available stock!", "error");
    return;
    }

    const alreadyAdded = billing.find(item => item.id === selectedProduct.id);
    if (alreadyAdded)
    {
    swal("Warning", "Product already added to bill", "warning");
    return;
    }

    setBilling([
    ...billing,
    {
        id: selectedProduct.id,
        name: selectedProduct.name,
        brand: selectedProduct.brand,
        category: selectedProduct.category?.name || '-',
        price: selectedProduct.selling_price,
        quantity: quantity,
        itemTotal: quantity * selectedProduct.selling_price,
    },
    ]);

    // Reset selectedProduct & quantity
    setSelectedProduct({});
    setQuantity(0);
};


  // Remove Product from Bill
const handleRemoveProduct = (id) => {
    setBilling(billing.filter(item => item.id !== id));
};

  // Action: Submit Bill
const handleSubmit = () => {
    if (!customerName || !date || billing.length === 0) {
    swal("Error", "Please fill all fields and add at least one product.", "error");
    return;
    }

    const formattedDate = new Date(date).toISOString().replace('T', ' ').split('.')[0];

    const data = {
    customer_name: customerName,
    date: formattedDate,
    email: email,
    contact: contact,
    items: billing.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
        total: item.itemTotal
    }))
    };

    axios.post('/api/store-bill', data).then(res => {
    if (res.data.status === 200) {
        swal("Success", res.data.message, "success");
        const billId = res.data.bill_id;

        // PDF Download
        window.open(`/api/bill-pdf/${res.data.bill_id}`, '_blank');

        // Reset form
        setBilling([]);
        setCustomerName('');
        setDate(new Date().toLocaleString());
        setEmail('');
        setContact('');

        // Trigger PDF download
        const link = document.createElement('a');
        link.href = `http://localhost:8000/api/bill-pdf/${billId}`;
        link.download = `bill_${billId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Reload updated product data
        axios.get('/api/view-product').then(r => {
        if (r.status === 200) {
            setProduct(r.data.products);
        }
        });

    } else 
    {
        swal("Error", res.data.message || "Unknown Error", "error");
    }
    });
};

  // Action: Print Bill (force download latest bill)
const handlePrint = () => 
    {
        if (!billing.length) {
        swal("Error", "No items to print", "error");
        return;
    }
    axios.get('/api/get-latest-bill-id').then(res => {
    const billId = res.data.bill_id;
    const link = document.createElement('a');
    link.href = `http://localhost:8000/api/bill-pdf/${billId}`;
    link.download = `bill_${billId}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    });
};

return( 

        <div className="container px-5 pt-1 border rounded shadow-lg" style={{ maxWidth: '1200px', backgroundColor: '#f9f9f9' }}>
    <h2 className="text-center mb-3" style={{ color: '#3498db' }}>Billing System</h2>
    <div className="row">
        <div className="col-md-6">
            <div className="form-group mb-3">
                <label className="mb-2" style={{ color: '#666' }}>Customer Name:</label>
                <input type="text" className="form-control form-control-sm" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
            </div>
        </div>
        <div className="col-md-6">
            <div className="form-group mb-3">
                <label className="mb-2" style={{ color: '#666' }}>Date & Time</label>
                <input type="text" className="form-control form-control-sm" value={date} readOnly />
            </div>
        </div>
    </div>

    <div className="row mb-4">
        <div className="col-md-6">
            <div className="form-group mb-3">
                <label className="mb-2" style={{ color: '#666' }}>Email</label>
                <input type="email" className="form-control form-control-sm" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
        </div>
        <div className="col-md-6">
            <div className="form-group mb-2">
                <label className="mb-2" style={{ color: '#666' }}>Contact Number</label>
                <input type="text" className="form-control form-control-sm" value={contact} onChange={(e) => setContact(e.target.value)} />
                <button type="button" className="btn btn-primary mt-3 float-end" onClick={() => setShowPopup(true)}>Add Product</button>
            </div>
        </div>
    </div>

    {/* Product Table Popup */}
    {showPopup && (
        <div className="popup mt-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="popup-content" style={{ maxHeight: '600px', backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '60%' }}>
                <button className="btn btn-secondary float-end" onClick={() => setShowPopup(false)}>Close</button>
                <h2>Products</h2>

                <div className="" style={{ maxHeight: '450px', overflowY: 'auto' }}>
                    <table className="table table-striped table-bordered">
                        <thead className="table-info" style={{ position: 'sticky', top: 0, zIndex: 1 }}>
                            <tr>
                                <th>Name</th>
                                <th>Brand</th>
                                <th>Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {viewProduct.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.brand}</td>
                                    <td>{item.category.name}</td>
                                    <td>{item.selling_price}</td>
                                    <td>
                                        Available: <b>{item.qty}</b><br />
                                        <input
                                            type="number"
                                            min="1"
                                            max={item.qty}
                                            value={selectedProduct.id === item.id ? quantity : ''}
                                            onChange={(e) => {
                                                if (e.target.value > item.qty) {
                                                    swal("Error", "Quantity exceeds available stock!", "error");
                                                } else {
                                                    setSelectedProduct(item);
                                                    setQuantity(e.target.valueAsNumber);
                                                }
                                            }}
                                        />
                                    </td>
                                    <td><button className="btn btn-primary btn-sm" onClick={() => { setSelectedProduct(item); handleAddProduct(); setShowPopup(false); }}>Add</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )}

    {/* Bill Table */}
    <div className="table-responsive mt-1">
        <table className="table table-bordered table-striped">
            <thead className=" table-success">
                <tr>
                    <th>Product Name</th>
                    <th className="text-center">Brand</th>
                    <th className="text-center">Type</th>
                    <th className="text-center">Price</th>
                    <th className="text-center">Quantity</th>
                    <th className="text-center">Item Total</th>
                    <th className="text-center">Action</th>
                </tr>
            </thead>
            <tbody>
                {billing.length === 0 ? (
                    <tr>
                        <td colSpan="7" className="text-center">No items added</td>
                    </tr>
                ) : (
                    billing.map((item) => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td className="text-center">{item.brand}</td>
                            <td className="text-center">{item.category || '-'}</td>
                            <td className="text-center">{item.price}</td>
                            <td className="text-center">{item.quantity}</td>
                            <td className="text-center">{item.itemTotal}</td>
                            <td className="text-center"><button className="btn btn-danger btn-sm" onClick={() => handleRemoveProduct(item.id)}><i className="fa-solid fa-trash"></i></button></td>
                        </tr>
                    ))
                )}
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan="5" className="text-end fw-bold">Grand Total</td>
                    <td colSpan="2" className="fw-bold">Rs : {billing.reduce((total, item) => total + (item.itemTotal), 0)}
                    </td>
                </tr>
            </tfoot>
        </table>
        <button className="btn btn-success float-end m-1" onClick={handleSubmit}>Pay  Now <i class="fa-solid fa-dollar-sign"></i></button>
    </div>
</div>


        /*<div className="container container-border mt-3" style={{width:1000+'px'}}>
            
            <h3>Billing System</h3>
            <div className="container p-3 mx-auto border border-3 ">
                <form>
                    <div className='row mx-5'>
                        <div className="form-group col-sm-6">
                        <label>Customer Name:</label>
                        <input type="text" className="form-control form-control-sm" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                        </div>
                        <div className="form-group col-sm-6">
                        <label>Date & Time</label>
                        <input type="text" className="form-control form-control-sm" value={date} readOnly  onChange={(e) => setDate(e.target.value)} />
                        </div>
                    </div>

                    <div className='row mx-5'>
                        <div className="form-group col-sm-6">
                        <label>Email</label>
                        <input type="email" className="form-control form-control-sm" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="form-group col-sm-6">
                        <label>Contact Number</label>
                        <input type="text" className="form-control form-control-sm" value={contact} onChange={(e) => setContact(e.target.value)}/>
                        <button type="button" className="btn btn-primary mt-3 float-end" onClick={() => setShowPopup(true)}>Add Product</button>
                        </div>
                    </div>
                </form>
            </div>

                {/*product table*//*}
            {showPopup && (
                
                <div className="popup mt-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                    <div className="popup-content " style={{maxHeight:600+'px', backgroundColor: '#fff', padding: 20, borderRadius: 10 }}>
                        <button className="btn btn-secondary float-end" onClick={() => setShowPopup(false)}>Close</button>
                        <h2>Products</h2>
                        

                        <div className="" style={{maxHeight:450+'px',overflowY:'auto'}}>
                        <table className="table table-striped table-bordered">
                            <thead className="table-info" style={{position:'sticky',top:0,zIndex:1}}>
                                <tr>
                                <th>Name</th>
                                <th>Brand</th>
                                <th>Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    //display_Productdata=
                                    viewProduct.map( (item) => (
                                            <tr key={item.id}>
                                                <td>{item.name}</td>
                                                <td>{item.brand}</td>
                                                <td>{item.category.name}</td>
                                                <td>{item.selling_price}</td>
                                                <td>
                                                    Available: <b>{item.qty}</b><br />
                                                    <input 
                                                        type="number" 
                                                        min="1"
                                                        max={item.qty}
                                                        value={selectedProduct.id === item.id ? quantity : ''} 
                                                        onChange={(e) => {
                                                        if (e.target.value > item.qty) 
                                                        {
                                                            swal("Error", "Quantity exceeds available stock!", "error");
                                                        }
                                                        else 
                                                        {
                                                            setSelectedProduct(item);
                                                            setQuantity(e.target.valueAsNumber);
                                                        }
                                                        }} 
                                                    />
                                                </td>
                                                <td><button className="btn btn-primary  btn-sm" onClick={() => { setSelectedProduct(item); handleAddProduct(); setShowPopup(false); }}>Add</button></td>
                                            </tr>
                                    ))
                                }
                            </tbody>

                        </table>
                        </div>
                    </div>
                    
                </div>
            )}





            {/*bill table*//*}
            <div className='container-border border-3"'>
                
                <table className="table table-border border table-striped">
                    <thead class=" table-primary"> 
                    <tr>
                        <th>Product Name</th>
                        <th>Brand</th>
                        <th>Type</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Item Total</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                        {billing.length === 0 ? (
                            <>
                            <tr>
                                <td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                            </tr><tr>
                                    <td colSpan="7" className="text-center">No items added</td>
                            </tr>
                            </>
                        ) : (
                            billing.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.brand}</td>
                                    <td>{item.category || '-'}</td>
                                    <td>{item.price}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.itemTotal}</td>
                                    <td><button className="btn btn-danger btn-sm" onClick={() => handleRemoveProduct(item.id)}><i class="fa-solid fa-trash"></i></button></td>
                                </tr>
                            ))
                        )}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan="5" className="text-end fw-bold">Grand Total</td>
                                    <td colSpan="2" className="fw-bold">
                                    {billing.reduce((total, item) => total + (item.itemTotal), 0)}
                                    </td>
                                </tr>
                            </tfoot>
                </table>
                <button className="btn btn-success float-end m-1" onClick={handleSubmit}>Pay</button>
            </div>
        </div>*/
);
}

export default POS;







































/*import axios from "axios";
import { useEffect, useState } from "react";
import swal from 'sweetalert';

function POS() {

    //product table
    const[loading,setLoading]=useState(true);
    const [viewProduct, setProduct] = useState([]);

    useEffect(() => {
    document.title = "View Product";
    axios.get('/api/view-product').then(res => {
        if (res.status === 200) 
        {
            setProduct(res.data.products);
        }
        setLoading(false);
    });
    }, []);

    var display_Productdata="";

    const [date, setDate] = useState(new Date().toLocaleString());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setDate(new Date().toLocaleString());
        }, 1000); // Update date and time every second

        return () => clearInterval(intervalId); // Clean up interval when component unmounts
    }, []);



    //set input fields
    const [customerName, setCustomerName] = useState('');
    //const [date, setDate] = useState('');
    const [email, setEmail] = useState('');
    const [contact, setContact] = useState('');




    const [selectedProduct, setSelectedProduct] = useState({});
    const [quantity, setQuantity] = useState(0);
    const [billing, setBilling] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    
    const handleAddProduct = () => {
    if (!selectedProduct.id || quantity <= 0)
    {
        swal("Warning", "Please select a product and valid quantity", "warning");
        return;
    }

    if (quantity > selectedProduct.qty) 
    {
        swal("Error", "Selected quantity exceeds available stock!", "error");
        return;
    }

    // Check if product is already added
    const alreadyAdded = billing.find((item) => item.id === selectedProduct.id);
    if (alreadyAdded) 
    {
        swal("Warning", "Product already added to bill", "warning");
        return;
    }

    setBilling([
        ...billing,
        {
        id: selectedProduct.id,
        name: selectedProduct.name,
        brand: selectedProduct.brand,
        price: selectedProduct.selling_price,
        quantity: quantity,
        itemTotal: quantity * selectedProduct.selling_price,
        },
    ]);

    // Reset selectedProduct & quantity
    setSelectedProduct({});
    setQuantity(0);
    };


    const handleRemoveProduct = (id) => {
    setBilling(billing.filter(item => item.id !== id));
    };

    const handleSubmit = () => {
    if (!customerName || !date || billing.length === 0) {
        swal("Error", "Please fill all fields and add at least one product.", "error");
        return;
    }

    const formattedDate = new Date(date).toISOString().replace('T' , ' ').split('.')[0]; // Format date to YYYY-MM-DD HH:MM:SS

    const data = {
        customer_name: customerName,
        date: formattedDate,
        email: email,
        contact: contact,
        items: billing.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
        total: item.itemTotal
        }))
    };

    axios.post('/api/store-bill', data).then(res => {
        if (res.data.status === 200) {
        swal("Success", res.data.message, "success");
        const billId = res.data.bill_id;

            // download PDF
        window.open(`/api/bill-pdf/${res.data.bill_id}`, '_blank');

        // Reset form
        setBilling([]);
        setCustomerName('');
        setDate(new Date().toLocaleString());
        setEmail('');
        setContact('');

             // Trigger PDF download
        const link = document.createElement('a');
        link.href = `http://localhost:8000/api/bill-pdf/${billId}`;
        link.download = `bill_${billId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        } else 
        {
            swal("Error", res.data.message || "Unknown Error", "error");
        }
    });
    };

    const handlePrint = () => {
    if (!billing.length) {
        swal("Error", "No items to print", "error");
        return;
    }

    // assume latest inserted bill is last, so fetch last one (or pass ID from response)
    axios.get('/api/get-latest-bill-id').then(res => {
            const billId = res.data.bill_id;
            
            // Create a hidden <a> element to force download
            const link = document.createElement('a');
            link.href = `http://localhost:8000/api/bill-pdf/${billId}`;
            link.download = `bill_${billId}.pdf`;  // Optional: browser usually handles this
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    };
    

    

    return( 
        <div className="container container-border mt-3" style={{width:1000+'px'}}>
            
            <h3>Billing System</h3>
            <div className="container p-3 mx-auto border border-3 ">
                <form>
                    <div className='row mx-5'>
                        <div className="form-group col-sm-6">
                        <label>Customer Name:</label>
                        <input type="text" className="form-control form-control-sm" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                        </div>
                        <div className="form-group col-sm-6">
                        <label>Date & Time</label>
                        <input type="text" className="form-control form-control-sm" value={date} readOnly  onChange={(e) => setDate(e.target.value)} />
                        </div>
                    </div>

                    <div className='row mx-5'>
                        <div className="form-group col-sm-6">
                        <label>Email</label>
                        <input type="email" className="form-control form-control-sm"  />
                        </div>
                        <div className="form-group col-sm-6">
                        <label>Contact Number</label>
                        <input type="text" className="form-control form-control-sm" />
                        <button type="button" className="btn btn-primary mt-3 float-end" onClick={() => setShowPopup(true)}>Add Product</button>
                        </div>
                    </div>
                </form>
            </div>

                {/*product table*//*}
            {showPopup && (
                
                <div className="popup mt-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                    <div className="popup-content " style={{maxHeight:600+'px', backgroundColor: '#fff', padding: 20, borderRadius: 10 }}>
                        <button className="btn btn-secondary float-end" onClick={() => setShowPopup(false)}>Close</button>
                        <h2>Products</h2>
                        

                        <div className="" style={{maxHeight:450+'px',overflowY:'auto'}}>
                        <table className="table table-striped table-bordered">
                            <thead className="table-info" style={{position:'sticky',top:0,zIndex:1}}>
                                <tr>
                                <th>Name</th>
                                <th>Brand</th>
                                <th>Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {
                                    display_Productdata=
                                    viewProduct.map( (item) => (
                                            <tr key={item.id}>
                                                <td>{item.name}</td>
                                                <td>{item.brand}</td>
                                                <td>{item.category.name}</td>
                                                <td>{item.selling_price}</td>
                                                <td>
                                                    Available: <b>{item.qty}</b><br />
                                                    <input 
                                                        type="number" 
                                                        min="1"
                                                        max={item.qty}
                                                        value={selectedProduct.id === item.id ? quantity : ''} 
                                                        onChange={(e) => {
                                                        if (e.target.value > item.qty) 
                                                        {
                                                            swal("Error", "Quantity exceeds available stock!", "error");
                                                        }
                                                        else 
                                                        {
                                                            setSelectedProduct(item);
                                                            setQuantity(e.target.valueAsNumber);
                                                        }
                                                        }} 
                                                    />
                                                </td>
                                                <td><button className="btn btn-primary  btn-sm" onClick={() => { setSelectedProduct(item); handleAddProduct(); setShowPopup(false); }}>Add</button></td>
                                            </tr>
                                    ))
                                }
                                {/*viewProduct.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{product.type}</td>
                                    <td>{product.price}</td>
                                    <td><input type="number" value={quantity} onChange={(e) => setQuantity(e.target.valueAsNumber)} /></td>
                                    <td><button className="btn btn-primary" onClick={() => { setSelectedProduct(product); handleAddProduct(); setShowPopup(false); }}>Add</button></td>
                                </tr>
                                ))*//*}
                            </tbody>

                        </table>
                        </div>
                    </div>
                    
                </div>
            )}





            {/*bill table*//*}
            <div className='container-border border-3"'>
                
                <table className="table table-border border-2 table-striped">
                    <thead class="table-dark"> 
                    <tr>
                        <th>Product Name</th>
                        <th>Brand</th>
                        <th>Type</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Item Total</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                        {billing.length === 0 ? (
                            <>
                            <tr>
                                <td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                            </tr><tr>
                                    <td colSpan="7" className="text-center">No items added</td>
                            </tr>
                            </>
                        ) : (
                            billing.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.brand}</td>
                                    <td>{item.category?.name || '-'}</td>
                                    <td>{item.price}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.itemTotal}</td>
                                    <td><button className="btn btn-danger btn-sm" onClick={() => handleRemoveProduct(item.id)}><i class="fa-solid fa-trash"></i></button></td>
                                </tr>
                            ))
                        )}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan="5" className="text-end fw-bold">Grand Total</td>
                                    <td colSpan="2" className="fw-bold">
                                    {billing.reduce((total, item) => total + (item.itemTotal), 0)}
                                    </td>
                                </tr>
                            </tfoot>
                </table>
                <button className="btn btn-success float-end m-1" onClick={handleSubmit}>Submit</button>
                <button className="btn btn-primary float-end m-1" onClick={handleSubmit}>Print</button>
            </div>
        </div>
);
}
export default POS;*/
