import axios from "axios";
import { useEffect, useState } from "react";
import swal from 'sweetalert';

function ViewUsers(){

    const[loading,setLoading]=useState(true);
    const[userslist,setUserslist]=useState(true);

    useEffect(()=>{
        axios.get('/api/view-users').then(res=>{
            //console.log(res.data.users);
            if(res.status===200)
            {
                setUserslist(res.data.users)
            }
            setLoading(false);
        });
    },[]);

    const deleteCategory=(e,id)=>{
        e.preventDefault();

        const thisClicked=e.currentTarget;
        thisClicked.innerText="Deleting";

        axios.delete(`api/delete-users/${id}`).then(res=>{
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

    var viewusers_HTMLTABLE="";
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

    else
    {
        viewusers_HTMLTABLE=
        userslist.map( (item) => {
            return(
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.role_as === 1 ? 'Admin' : 'Cashier'}</td>
                    <td className="text-center">
                        <img className="rounded-circle" src={`http://localhost:8000/${item.image}`} 
                        width="60px" 
                        alt={item.name}/>
                    </td>
                    <td>
                        <a href={`edit-users/${item.id}`} className="btn btn-success btn-sm"><i class="fa-solid fa-pen-to-square"></i></a>
                    </td>
                    <td>
                        <button type="button" onClick={(e)=>deleteCategory(e,item.id)} className="btn btn-danger btn-sm"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            )
        });
    }

    return(
        <div className="container px-5">
            <div className="card mt-4">
                <div className="card-header">
                    <h4>View Users
                        <a href="/admin/add-users" className="btn btn-primary btn-sm float-end"><i class="fa-solid fa-plus"></i> Add Users</a>
                    </h4>
                </div>
                <div className="card-body">
                    <table className="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Image</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {viewusers_HTMLTABLE}

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ViewUsers;