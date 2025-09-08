import axios from "axios";
import { useEffect, useState } from "react";
import swal from 'sweetalert';

function ViewCategory(){

    const[loading,setLoading]=useState(true);
    const[categorylist,setCategorylist]=useState(true);

    useEffect(()=>{
        axios.get('/api/view-category').then(res=>{
            //console.log(res.data.category);
            if(res.status===200)
            {
                setCategorylist(res.data.category)
            }
            setLoading(false);
        });
    },[]);

    const deleteCategory=(e,id)=>{
        e.preventDefault();

        const thisClicked=e.currentTarget;
        thisClicked.innerText="Deleting";

        axios.delete(`api/delete-category/${id}`).then(res=>{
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

    useEffect(() => {
    setTimeout(() => {
    setLoading(false);
    }, 2000);
    }, []);

    //search
    const [searchInputs, setSearchInputs] = useState({ query: "" });
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setSearchInputs({ ...searchInputs, [name]: value });
    };

    const handleSearch = () => {
        setSearching(true);
        axios.get("/api/search-category", {
            params: { query: searchInputs.query }
        })
        .then((res) => {
            setSearchResults(res.data);
        })
        .catch((err) => console.error("Search error:", err));
    };

    var viewcategory_HTMLTABLE="";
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
        const resultsToMap = searching ? searchResults : categorylist;

        viewcategory_HTMLTABLE = resultsToMap.map((item) => {
            return(
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.descrip}</td>
                    
                    {localStorage.getItem("auth_role") === "admin" && <td>
                        <a href={`edit-category/${item.id}`} className="btn btn-success btn-sm"><i class="fa-solid fa-pen-to-square"></i></a>
                    </td>}
                    
                    {localStorage.getItem("auth_role") === "admin" && <td>
                        <button type="button" onClick={(e)=>deleteCategory(e,item.id)} className="btn btn-danger btn-sm"><i class="fa-solid fa-trash"></i></button>
                    </td>}
                    
                </tr>
            )
        });
    }

    return(
        <div className="container p-4 px-5" style={{width:"95%"}}>
            <div className="mb-3">
                        {/* Search Input */}
                        <div className="d-flex justify-content-center">
                        <div className="input-group ps-5" style={{ maxWidth: "400px" }}>
                            <input className="form-control form-control-sm" 
                            value={searchInputs.query}
                            style={{ maxWidth: 200 + 'px' }} 
                            name="query" 
                            onChange={handleChange}
                            type="text" 
                            placeholder="Search for Category" />
                    
                            <button 
                            onClick={handleSearch} 
                            className="btn btn-primary" type="button">
                                <i className="fas fa-search"></i>
                            </button>
                            <button onClick={() => {
                                setSearching(false); 
                                setSearchResults([]);
                                setSearchInputs({ query: ""});
                            }} className="btn btn-danger" type="button"><i class="fa-solid fa-circle-xmark"></i></button>
                        </div>
                        </div>
                    </div>
            <div className="card mt-4">
                <div className="card-header">
                    <h4>View Category
                        <a href="/admin/add-category" className="btn btn-primary btn-sm float-end"><i class="fa-solid fa-plus"></i> Add Category</a>
                    </h4>
                </div>

                {/*Show category data to table*/}
                <div className="card-body">
                    <table className="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Category Name</th>
                                <th>Description</th>
                                
                                {localStorage.getItem("auth_role") === "admin" && <th>Edit</th>}
                                {localStorage.getItem("auth_role") === "admin" && <th>Delete</th>}
                                
                            </tr>
                        </thead>
                        <tbody>
                            {viewcategory_HTMLTABLE}

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ViewCategory;