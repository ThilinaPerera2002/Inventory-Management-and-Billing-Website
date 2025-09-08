import React from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import swal from 'sweetalert';

function Logout (){

    const navigate=useNavigate();

    const logoutSubmit=(e)=>{
        e.preventDefault();

        //axios.defaults.headers.common['Authorization'];
        axios.post('/api/logout').then(res=>{
            if(res.data.status === 200)
            {
                localStorage.removeItem('auth_token');
                localStorage.removeItem('auth_name');
                swal("Success",res.data.message,"success");
                navigate('/login');
            }
        });
    }

return logoutSubmit;
}

export default Logout;