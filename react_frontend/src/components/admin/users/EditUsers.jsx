import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import swal from "sweetalert";

function EditUsers() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(true);

    const [usersInput, setUsers] = useState({
        name: '',
        email: '',
        role_as: '',
        password: '',
    });

    //const [roleCheckbox, setRoleCheckbox] = useState(false);
    const [errorList, setError] = useState([]);
    const [picture,setPicture]=useState([]);

    //Handle text input
    const handleInput = (e) => {
        setUsers({ ...usersInput, [e.target.name]: e.target.value });
    };

    const handleRoleChange = (e) => {
        setUsers({ ...usersInput, role_as: e.target.value });
    };


    const handleImage=(e)=>{
        setPicture({image:e.target.files[0]});
    }

    //  Load user data
    useEffect(() => {
        axios.get(`/api/edit-users/${id}`).then(res => {
            if (res.data.status === 200) {
                setUsers({
                    name: res.data.user.name,
                    email: res.data.user.email,
                    role_as: res.data.user.role_as,
                    password: '', // Password should NOT be sent from the backend
                    image: res.data.user.image,
                });
                //setRoleCheckbox(res.data.user.role_as === 1);
            } 
            else if (res.data.status === 404) {
                swal("Error", res.data.message, "error");
                navigate("/admin/view-users");
            }
            setLoading(false);
        });
    }, [id, navigate]);

    //  Handle form submission
    const updateUsers = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', usersInput.name);
        formData.append('email', usersInput.email);
        formData.append('password', usersInput.password);
        formData.append('role_as', usersInput.role_as);
        formData.append('image', picture.image);
            
        //const data = {
            //name: usersInput.name,
            //email: usersInput.email,
            //password: usersInput.password,
            //role_as: roleCheckbox ? 1 : 0,
        //};
        axios.post(`/api/update-users/${id}`, formData, {
        headers: {
        'Content-Type': 'multipart/form-data'
    },
}).then(res=>{
        

        //axios.put(`/api/update-users/${id}`, data).then(res => {
            if (res.data.status === 200) 
            {
                swal("Success", res.data.message, "success");
                navigate("/admin/view-users");
            } 
            else if (res.data.status === 422) 
            {
                swal("All Fields Are Required", "", "error");
                setError(res.data.validation_errors);
            } 
            else if (res.data.status === 404) 
            {
                swal("Error", res.data.message, "error");
                navigate("/admin/view-users");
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


    return (
        <div className="container mt-5" style={{width:550+'px'}}>
            <div className="card">
                <div className="card-header p-3">
                    <h4>Edit User
                        <a href="/admin/view-users" className="btn btn-primary btn-sm float-end">Back</a>
                    </h4>
                </div>
                <div className="card-body">
                    <form onSubmit={updateUsers}>
                        <div className="form-group mb-3">
                            <label>Name</label>
                            <input type="text" name="name" onChange={handleInput} value={usersInput.name} className="form-control" />
                            <small className="text-danger">{errorList.name}</small>
                        </div>
                        <div className="form-group mb-3">
                            <label>Email</label>
                            <input type="email" name="email" onChange={handleInput} value={usersInput.email} className="form-control" />
                            <small className="text-danger">{errorList.email}</small>
                        </div>
                        <div className="form-group mb-3">
                            <label>Password (enter new one if needed)</label>
                            <input type="password" name="password" onChange={handleInput} value={usersInput.password} className="form-control" />
                            {/*<small className="text-danger">{errorList.password}</small>*/}
                        </div>
                        <div className="col-md-8 form-group mb-3">
                                <label>Image</label>
                                <input type="file" name="image" onChange={handleImage} className="form-control"/>
                                <img src={`http://localhost:8000/${usersInput.image}`} width="80px"/>
                            </div>
                        {/*<div className="form-group mb-3">
                            <label>Admin Role</label>
                            <input type="checkbox" name="role_as" onChange={handleCheckbox} checked={roleCheckbox} className="w-50 h-50" />
                            <small className="text-danger">{errorList.role_as}</small>
                        </div>*/}
                        <div className="form-group mb-3">
                            <label>Role</label>
                            <select
                                name="role_as"
                                className="form-control"
                                value={usersInput.role_as}
                                onChange={handleRoleChange} 
                            >
                                <option value="">-- Select Role --</option>
                                <option value="0">User</option>
                                <option value="1">Admin</option>
                            </select>
                            <small className="text-danger">{usersInput.errorList?.role_as}</small>
                        </div>
                        <button type="submit" className="btn btn-primary px-4 float-end">Update</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditUsers;
