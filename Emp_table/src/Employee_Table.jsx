import { useEffect, useState } from "react";
import axios from "axios";


function Emp_Table(){

     const[employees,setEmployees] = useState([]);

    useEffect(() =>{

    axios
       .get("https://6a27b8c34e1e783349a449ff.mockapi.io/api/v1/user")

        .then((response)=> {
            console.log(response.data);
            setEmployees(response.data);
        }
    )

        .catch((error)=>{
            console.log(error)
        });
    
},[]);

      
    return(
        <table border="1">
            <thead>
                <tr>
                    <td>Name</td>
                    <td>Avatar</td>
                    <td>Address</td>
                    <td>id</td>
                </tr>
            </thead>
            <tbody>
                {employees.map((employee)=> (
                    <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>
           <img
             src={employee.avatar}
             alt={employee.name}
             width="50"
                height="50"
                />
            </td>
                    <td>{employee.address}</td>
                    <td>{employee.id}</td>
                    </tr>
               ) )}
            </tbody>
        </table>

    );
}

export default Emp_Table;

