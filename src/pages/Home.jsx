import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTimer } from '../redux/counter/counterSlice'

function Home() {
    const dispatch = useDispatch()
    const {timer} = useSelector((state) => state.count)
  return (
    <div>
      Home
      <h2>{timer}</h2>
      <button onClick={() => dispatch(addTimer())}>Add</button>
    </div>
  )
}

export default Home
