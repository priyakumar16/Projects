import React, { useState } from 'react'
 
function Counterpage(){

const [counter,setCounter] =useState(0);
return(
    <> 
    <div className="container m-5">
        <h1 className='text-primary'> Counting Function</h1>
        <p> Counter Valuse is {counter} </p>
        <button className='btn btn-secondary' onClick={()=>(setCounter(counter+1))}>  Click Me </button>
    </div> 
    </>
);
}
 

export default Counterpage