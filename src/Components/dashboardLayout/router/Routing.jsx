import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../../../Pages/Dashboard";
import DashboardCard from "../dashboard/DashboardCard";
import AnalyticsCard from "../dashboard/AnalyticsCard";
import Products from "../e-commerce/Products";
import AddProduct from "../e-commerce/AddProduct";
import Billing from "../e-commerce/Billing";
import Invoices from "../e-commerce/Invoices";
import SingleInvoice from "../e-commerce/SingleInvoice";
import CreateInvoice from "../e-commerce/CreateInvoice";
import Transactions from "../e-commerce/Transactions";
import SingleTransaction from "../e-commerce/SingleTransaction";
import Calendar from "../calendar/Calendar";

const router = createBrowserRouter([
    {
        path:"/dashboard",
        element:<Dashboard/>,
        children:[
            {
                index:true,
                element:<DashboardCard/>
            },
            {
                path:"dashboardCard",
                element:<DashboardCard/>
            },
            {
                path:"analyticsCard",
                element:<AnalyticsCard/>
            },
            {
                path:"products",
                element:<Products/>
            },
            {
                path:"addProduct",
                element: <AddProduct/>
            },
            {
                path:"billing",
                element:<Billing/>
            },
            {
                path:"invoices",
                element:<Invoices/>
            },
            {
                path:"singleInvoices",
                element:<SingleInvoice/>
            },
            {
                path:"createInvoices",
                element:<CreateInvoice/>
            },
            {
                path:"transactions",
                element:<Transactions/>
            },
            {
                path:"singleTransactions",
                element:<SingleTransaction/>
            },
            {
                path:"calendar",
                element:<Calendar/>
            }
        ]
    }
])

export default router;