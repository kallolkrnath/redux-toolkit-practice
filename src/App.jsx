import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/features/counterSlice';

const App = () => {

  const dispatch = useDispatch(); // dispatch is a function that dispatches an action to the store
  const count = useSelector((state) => state.counter.value); // useSelector is a function that selects the state from the store
  const [num, setNum] = useState(0)
  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() =>{
        dispatch(increment())
      }}>Increment</button>

      <button onClick={() =>{
        dispatch(decrement())
      }}>Decrement</button>

      <input type="number" value={num} onChange={(e) => setNum(e.target.value)} />

      <button onClick={() =>{
        dispatch(incrementByAmount(Number(num)))
      }}>Increment by Amount</button>
    </div>
  )
}

export default App
