import React from 'react'
import { useState } from 'react'

function Counter() {
const[name ,setName]= useState('ekta');

  return (
    <div>
<h2>{name}</h2>

<button className="bg-green-500 p-5 border border-black" 
 onClick={(e)=>setName('sharma')}>
    
    Click </button>

<h2>{name}</h2>

<button className="bg-green-500 p-5 border border-black"
onClick={namechange}>

click </button>
<h2>name</h2>

<button className="bg-green-500 p-5 border border-Black"
onClick={namechange}></button>


    </div>
  )
}

export default Counter