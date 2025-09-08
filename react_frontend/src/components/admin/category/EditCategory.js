import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import swal from 'sweetalert';

function EditCategory(){



    const navigate =useNavigate();
    const[loading,setLoading]=useState(true);
    const [categoryInput,setCategory]=useState([]);
    const [error,setError]=useState([]);
    const {id} = useParams();

    useEffect(()=>{
        //const category_id=props.match.params.id;
        
        axios.get(`/api/edit-category/${id}`).then(res=>{
            if(res.data.status === 200)
            {
                setCategory(res.data.category);
            }
            else if(res.data.status === 404)
            {
                swal("Error",res.data.message,"error");
                navigate('/admin/view-category');
            }
            setLoading(false);
        });
    },[id]);



    const handleInput=(e)=>{
        e.persist();
        setCategory({...categoryInput,[e.target.name]:e.target.value})
    }




    const updateCategory=(e)=>{
        e.preventDefault();
    




    //const category_id=props.match.params.id;
    const data =categoryInput;
    axios.put(`/api/update-category/${id}`,data).then(res=>{
        if(res.data.status===200)
        {
            swal("Success", res.data.message || "", "success");
            setError([]);
        }
        else if(res.data.status===422)
        {
            setError(res.data.errors);
            swal("All fields are required", "", "error");
        }
        else if(res.data.status===404)
        {
            swal("Error", res.data.message || "", "error");
            navigate('admin/view-category');
        }
    });
};



    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
            <div 
                className="spinner-border text-info"
                style={{ width: '5rem', height: '5rem' }}
            ></div>
            </div>
        );
    }




    return(
    <div className="container mt-5" style={{width:600+'px'}}>
        <div className="card">
            <div className="card-header p-3">
                <h4>Edit Category
                    <a href="/admin/view-category" className="btn btn-primary btn-sm float-end">Back</a>
                </h4>
            </div>
        
    
        <div className="card-body px-5">
            <form onSubmit={updateCategory}>

            <div className="tab-content" id="myTabContent">
                <div className="tab-pane card-body border fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">
                
                <div className="form-group mb-3">
                    <label>Name</label>
                    <input type="text" name="name" onChange={handleInput} value={categoryInput.name} className="form-control"/>
                    <small className="text-danger">{error.name}</small> 
                </div>
                <div className="form-group mb-3">
                    <label>Description</label>
                    <textarea name="descrip"  onChange={handleInput} value={categoryInput.descrip} className="form-control"></textarea> 
                </div>
                {/*<div className="form-group mb-3">
                    <label>Status </label>
                    <input type="checkbox" name="status" onChange={handleInput} value={categoryInput.status} /> Status 0=shown/1=hidden
                </div>*/}

                </div>
            </div>
            <button type="submit" className="btn btn-primary px-4 float-end">Update</button>
        </form>
        </div>
        </div>
    </div>
        
);
}

export default EditCategory;
