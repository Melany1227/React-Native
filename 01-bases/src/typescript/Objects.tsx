import React from 'react'

const Objects = () => {
    const person: {
        name: string;
        lastName: string;
        age: number;
        isEmployed: boolean;
    } = {
        name: "Melany",
        lastName: "Suárez",
        age: 25,
        isEmployed: true
    }

  return (
    <div>
      <h1>Person Information</h1>
      <pre>{JSON.stringify(person, null, 5)}</pre>
    </div>
  )
}

export default Objects
