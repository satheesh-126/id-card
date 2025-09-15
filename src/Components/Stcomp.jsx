import { useState } from "react";
import { Link } from 'react-router-dom';


function Stcomp(){

    const[value, setValue] = useState();

    const increase = () => {
        setValue(100);
    };

    const decrease = () => {
        setValue(200);
    };

    return(
        <>  
            <div>{value}</div>
            <div onClick={increase}>+ (Plus)</div>
            <div onClick={decrease}>- (Minus)</div>
            <div>{value}</div>

            <Link to={"/home"}>Click here to go home</Link>
        </>
    )
}

export default Stcomp;