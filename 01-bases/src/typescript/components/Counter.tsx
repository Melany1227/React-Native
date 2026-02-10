import React, { useState } from 'react'
import useCounters from '../../hooks/useCounters'

const Counter = () => {

  const { count, updateValue } = useCounters();

  /* ======== ANTES DEL HOOK
  const [count, setCount] = useState(5);

  const updateValue = (value: number) => {
    //setCount(count + value);
    setCount(Math.max(value + count, 0));
  }
    */

  return (
    <div>
      <h1 class="font-bold">Counter:</h1>
       <button onClick = { () => updateValue(-1)} className="p-2 rounded-xl bg-blue-200 w-7 mx-2 hover:bg-blue-400"> -
      </button>
      <span class=""> Value: {count}</span>


      <button onClick = { () => updateValue(1)} className="p-2 rounded-xl bg-blue-200 w-7 mx-2 hover:bg-blue-400"> + 
      </button>
      
    </div>
  )
}

export default Counter
