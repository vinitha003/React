import {Link} from "react-router-dom";

function Sidebar(){
    return(
    <div style ={{
        width:"200px",
        height:"100vh",
        backgroundColor: "#f0f0f0",
        padding:"20px"

    }}>
        <h2>Menu</h2>
        <ul style={{listStyle:"none",padding:0}}>
            <li>
                <Link to ="/" >Dashboard</Link>
            </li>
            <li>
                <Link to ="/Users">Users</Link>
            </li>
        </ul>
        </div>
    );

}

export default Sidebar;