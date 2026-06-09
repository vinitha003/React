import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Sidebar from "./sidebar"
import Dashboard from "./dashboard"
import Users from "./users"

function Layout(){
    return(
        <BrowserRouter>
        <div style = {{display:"flex"}}>
           <Sidebar />
            <div style = {{padding:"20px",flex:1}}>
            <Routes>
            <Route  path = "/" element={<Dashboard />}></Route>
            <Route path = "/Users" element ={<Users />}></Route>
            </Routes>
            </div>
        </div>

        </BrowserRouter>
    );
}

export default Layout;