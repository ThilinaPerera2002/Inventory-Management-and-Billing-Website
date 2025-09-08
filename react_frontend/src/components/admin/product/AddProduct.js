import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import swal from 'sweetalert';

function AddProduct(){

    const imageRef = useRef();
    const [categorylist,setCategorylist]=useState([]);
    const [productInput,setProduct]=useState({
        category_id:'',
        name:'',
        description:'',

        selling_price:'',
        original_price:'',
        qty:'',
        brand:'',
    });

    const [picture,setPicture]=useState([]);
    const [errorlist,setError]=useState([]);

    const handleInput=(e)=>{
        e.persist();
        setProduct({...productInput,[e.target.name]:e.target.value});
    }

    const handleImage=(e)=>{
        setPicture({image:e.target.files[0]});
    }

    useEffect(()=>{
        axios.get('/api/all-category').then(res=>{
            if(res.data.status===200)
            {
                setCategorylist(res.data.category);
            }
        });
    },[]);

const submitProduct=(e)=>{
    e.preventDefault();

    const formData=new FormData();
    formData.append('image',picture.image);

    formData.append('category_id',productInput.category_id);
    formData.append('name',productInput.name);
    formData.append('description',productInput.description);

    formData.append('selling_price',productInput.selling_price);
    formData.append('original_price',productInput.original_price);
    formData.append('qty',productInput.qty);
    formData.append('brand',productInput.brand);

    axios.post('/api/store-product', formData, {
    headers: {
    'Content-Type': 'multipart/form-data'
    }
})


    axios.post('/api/store-product',formData).then(res=>{
        if(res.data.status===200)
        {
            swal('Success',res.data.message,'success');

            imageRef.current.value = "";//img field clear

            //all fields clear
            setProduct({...productInput,
                category_id:'',
                name:'',
                description:'',

                selling_price:'',
                original_price:'',
                qty:'',
                brand:'',
            });
            setError([]);
        }
        else if(res.data.status===422)
        {
            swal('All Fields Are Mandetory','','error');
            setError(res.data.errors);
        }
    });
    
}



    return(
        <div className="container px-4">
            <div className="card mt-5 mx-auto" style={{width:"850px",height:"434px"}}>
                <div className="card-header p-3">
                    <h4>Add Product
                        <a href="/admin/view-product" className="btn btn-primary btn-sm float-end">View Product</a>
                    </h4>
                </div>
                <div className="card-body">

                    <form onSubmit={submitProduct} encType="multipart/form-data" >

                        <ul class="nav nav-tabs" id="myTab" role="tablist">
                        <li class="nav-item" role="presentation">
                            <button class="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Basic</button>
                        </li>
                    
                        <li class="nav-item" role="presentation">
                            <button class="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Advanced</button>
                        </li>
                        </ul>

                        <div class="tab-content" id="myTabContent" style={{height:"260px"}}>
                        
                        <div class="tab-pane card-body border fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">

                        <div className="form-group mb-3">
                            <label>Select Category</label>
                            <select name="category_id" onChange={handleInput} value={productInput.category_id} className="form-control">
                                <option>Select Category</option>
                                {
                                    categorylist.map((item)=>{
                                        return (
                                            <option value={item.id} key={item.id}>{item.name}</option>
                                        )
                                    })
                                }
                                
                            </select>
                            <small className="text-danger">{errorlist.category_id}</small>
                        </div>

                        <div className="form-group mb-3">
                            <label>Name</label>
                            <input type="text" name="name" onChange={handleInput} value={productInput.name} className="form-control"/>
                            <small className="text-danger">{errorlist.name}</small>
                        </div>
                        <div className="form-group mb-1">
                            <label>Description</label>
                            <textarea name="description" onChange={handleInput} value={productInput.description} className="form-control"></textarea>
                        </div>


                        </div>

                        <div class="tab-pane card-body border fade" id="contact-tab-pane" role="tabpanel" aria-labelledby="seotag-tab" tabindex="0">
                        <div className="row">

                            <div className="col-md-4 form-group mb-3">
                                <label>Selling Price</label>
                                <input type="text" name="selling_price" onChange={handleInput} value={productInput.selling_price} className="form-control"/>
                                <small className="text-danger">{errorlist.selling_price}</small>
                            </div>
                            <div className="col-md-4 form-group mb-3">
                                <label>Original Price</label>
                                <input type="text" name="original_price" onChange={handleInput} value={productInput.original_price} className="form-control"/>
                                <small className="text-danger">{errorlist.original_price}</small>
                            </div>
                            <div className="col-md-4 form-group mb-3">
                                <label>Quantity</label>
                                <input type="text" name="qty" onChange={handleInput} value={productInput.qty} className="form-control"/>
                                <small className="text-danger">{errorlist.qty}</small>
                            </div>
                            <div className="col-md-4 form-group mb-3">
                                <label>Brand</label>
                                <input type="text" name="brand" onChange={handleInput} value={productInput.brand} className="form-control"/>
                                <small className="text-danger">{errorlist.brand}</small>
                            </div>
                            <div className="col-md-8 form-group mb-3">
                                <label>Image</label>
                                <input type="file" name="image" onChange={handleImage} ref={imageRef} className="form-control"/>
                            </div>

                        </div>
                        
                        
                        </div>
                        </div>
                        <button type="submit" className="btn btn-primary px-4 mt-2 float-end">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddProduct;