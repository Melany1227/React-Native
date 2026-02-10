import { useState } from 'preact/hooks'
import BasicTypes from "./typescript/Types"
import './app.css'
import Objects from './typescript/Objects'
import { Functions } from './typescript/Functions'
import Counter from './typescript/components/Counter'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div class= "flex flex-col items-center justify-center h-svh">
          <h1 class="text-3xl font-bold underline mb-5 text-4xl" >Vite + React + TS</h1>
          {/* <Objects /> */}
          {/* <Functions/> */}
          {/* <BasicTypes /> */}
          <Counter />
        </div>
    </>
  )
}
