import axios from "axios";
import React, { useState } from "react";
import swal from 'sweetalert';

function Category(){

    const[categoryInput, setCategory]=useState({
        name:'',
        descrip:'',
        //status:'',
        error_list:[],
    });

    const handleInput=(e)=>{
        e.persist();
        setCategory({...categoryInput,[e.target.name]:e.target.value})
    }

    const submitCategory=(e) =>{
        e.preventDefault();

        const data ={
            name:categoryInput.name,
            descrip:categoryInput.descrip,
            //status:categoryInput.status,
        }

        axios.post('/api/store-category',data).then(res =>{
            if(res.data.status === 200)
            {
                swal("Success",res.data.message,"success");
                document.getElementById('CATEGORY_FORM').reset();
            }
            else if(res.data.status === 400)
            {
                setCategory({...categoryInput,error_list:res.data.errors});
            }
        });
    }

    {/*var display_errors=[];
    if(categoryInput.error_list)
    {
        display_errors=[
            categoryInput.error_list.slug,
            categoryInput.error_list.name,
            categoryInput.error_list.meta_title,
        ]
    }*/}

    return(
        <div className="container mt-5" style={{width:550+'px'}}>
            <div className="card">
            <div className="card-header p-3">
            <h4 className=""> Add Category
                <a href="/admin/view-category" className="btn btn-primary btn-sm float-end">View Category</a>
            </h4>
            </div>
            <div className="card-body">
            <form onSubmit={submitCategory} id="CATEGORY_FORM">

                <div className="tab-content" id="myTabContent">
                    <div className="tab-pane card-body border fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">
                    
                    <div className="form-group mb-3">
                        <label>Name</label>
                        <input type="text" name="name" required onChange={handleInput} value={categoryInput.name} className="form-control"/> 
                    </div>
                    <div className="form-group mb-3">
                        <label>Description</label>
                        <textarea name="descrip"  onChange={handleInput} value={categoryInput.descrip} className="form-control"></textarea> 
                    </div>
                    {/*<div className="form-group mb-3">
                        <label>Status</label>
                        <input type="checkbox" name="status" onChange={handleInput} value={categoryInput.status} /> Status 0=shown/1=hidden
                    </div>*/}

                    </div>
                </div>
                <button type="submit" className="btn btn-primary px-4 float-end">Submit</button>
            </form>
            </div>
            </div>
        </div>
    );
};

export default Category;