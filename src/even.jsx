import { useState } from "react"

export default function EvenNumber (){

    const [even, setEven]= useState(0);

    const handleEven = () =>{
        const newEven = even + 2;
        setEven(newEven)
    }


    const evenStyle ={
        border: '3px solid yellow',
        margin:'10px',
        padding: '10px'
    }

    return(
        <div style={evenStyle}>
            <h3>Even Number Counter</h3>
            {
                even > 99 && <p>Even Number Crossed the 100</p>
            }
            <h5>Even Number: {even}</h5>
            <button onClick={handleEven}>Add Even</button>
        </div>
    )
}