import { useState, useEffect } from "react";
import load from "../assets/img.gif";
import axios from "axios";

function Apiinteg(){

    const[users, setUsers] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
            axios.get("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                console.log(response);
                
                setUsers(response.data);
              
            })
            .catch(error => {
                console.error("Error value "+error);
                
            })
    });

    if(loading){
        return(
            <img src={load} alt="" />
        )
    }

    return(
        <>
            <div>
                {
                    users.map(user =>(
                        <li>
                            <p>{user.name} - {user.email} - {user.address.city} </p> 
                        </li>
                    ))
                }
            </div>
        </>
    )
}

export default Apiinteg;