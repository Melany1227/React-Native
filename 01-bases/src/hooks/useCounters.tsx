  import React, { useState } from 'react'
  
  const useCounters = () => {
    const [count, setCount] = useState(5);

    const updateValue = (value: number) => {
        setCount(Math.max(value + count, 0));
    };
    
    /*Devuelve un objeto y por eso en Counters.tsx (L:6) permite hacer la desestructuración de un objeto también */
    return {
        // Properties
        count,
        // Actions
        updateValue,
    };
  }
  
  export default useCounters
  