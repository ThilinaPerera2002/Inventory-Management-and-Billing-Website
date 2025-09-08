import React, { useState, useRef } from "react";
import axios from 'axios';
import swal from 'sweetalert';

function AddUsers (){

    const imageRef = useRef();
    const [addUsers,setUsers] =useState({
        name: '',
        email: '',
        password: '',
        role_as:'',
        error_list:[],
    });

    const handleInput =(e) =>{
        e.persist();
        setUsers({...addUsers,[e.target.name]: e.target.value });
    }

    const [picture,setPicture]=useState([]);
    const handleImage=(e)=>{
        setPicture({image:e.target.files[0]});
    }

    const submitUsers = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', addUsers.name);
    formData.append('email', addUsers.email);
    formData.append('password', addUsers.password);
    formData.append('role_as', addUsers.role_as);
    formData.append('image', picture.image);

    axios.post('/api/store-users', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }).then(res => {
        if (res.data.status === 200) {
            swal("Success", res.data.message, "success");

            imageRef.current.value = ""; // clear file input
            setUsers({
                name: '',
                email: '',
                password: '',
                role_as: '',
                error_list: [],
            });
        } else {
            setUsers({ ...addUsers, error_list: res.data.validation_errors });
        }
    });
};


return(
        <div className="container mt-5" style={{width:600+'px'}}>
            <div className="card">
                <div className="card-header p-3">
                    <h4>Add Users
                        <a href="/admin/view-users" className="btn btn-primary btn-sm float-end">View Users</a>
                    </h4>
                </div>
                <div className="card-body px-5 mx-5">

                    <form onSubmit={submitUsers} encType="multipart/form-data" >

                        <div className="form-group mb-3">
                            <label>Name</label>
                            <input type="text" name="name" onChange={handleInput} value={addUsers.name} className="form-control"/>
                            <small className="text-danger">{addUsers.error_list?.name}</small>
                        </div>
                        <div className="form-group mb-3">
                            <label>Email</label>
                            <input type="text" name="email" onChange={handleInput} value={addUsers.email} className="form-control"/>
                            <small className="text-danger">{addUsers.error_list?.email}</small>
                        </div>
                        <div className="form-group mb-3">
                            <label>Password</label>
                            <input type="text" name="password" onChange={handleInput} value={addUsers.password} className="form-control"/>
                            <small className="text-danger">{addUsers.error_list?.password}</small>
                        </div>
                        <div className="form-group mb-3">
                                <label>Image</label>
                                <input type="file" name="image" onChange={handleImage} ref={imageRef} className="form-control"/>
                                <small className="text-danger">{addUsers.error_list?.image}</small>
                            </div>
                        <div className="form-group mb-3">
                            <label>Role</label>
                            <select
                                name="role_as"
                                className="form-control"
                                value={addUsers.role_as}
                                onChange={handleInput}
                            >
                                <option value="">-- Select Role --</option>
                                <option value="0">User</option>
                                <option value="1">Admin</option>
                            </select>
                            <small className="text-danger">{addUsers.error_list?.role_as}</small>
                        </div>
                        <button type="submit" className="btn btn-primary px-4 mt-2">Submit</button>
                    </form>
                </div>
            </div>
        </div>
);
}

export default AddUsers;