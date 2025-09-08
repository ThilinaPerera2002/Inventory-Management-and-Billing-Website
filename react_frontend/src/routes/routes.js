import Dashboard from "../components/admin/Dashboard";
import POS from "../components/frontend/POS";
import Category from "../components/admin/category/Category";
import EditCategory from "../components/admin/category/EditCategory";
import ViewCategory from "../components/admin/category/ViewCategory";
import AddProduct from "../components/admin/product/AddProduct";
import EditProduct from "../components/admin/product/EditProduct";
import ViewProduct from "../components/admin/product/ViewProduct";
import AddUsers from "../components/admin/users/AddUsers";
import ViewUsers from "../components/admin/users/ViewUsers";
import Login from "../components/frontend/auth/Login";
import UserDashboard from "../components/frontend/UserDashboard";
import ReportGenerate from "../components/admin/ReportGenerate";

const routes =[
    {path: '/admin/dashboard',element:<Dashboard/>},

    {path:'/user-dashboard', element:<UserDashboard/>},

    {path: '/admin/add-category',element:<Category/>},
    {path: '/admin/edit-category/:id',element:<EditCategory/>},

    {path: '/admin/add-product',element:<AddProduct/>},
    {path: '/admin/edit-product/:id',element:<EditProduct/>},

    {path: '/view-product',element:<ViewProduct/>},
    {path: '/view-category',element:<ViewCategory/>},

    {path: '/admin/report',element:<ReportGenerate/>},
    
    {path: '/admin/view-users',element:<ViewUsers/>},
    {path: '/admin/view-add',element:<AddUsers/>},

    {path: '/pos',element:<POS/>},
    {path: 'login',element:<Login/>},

    
];

export default routes;