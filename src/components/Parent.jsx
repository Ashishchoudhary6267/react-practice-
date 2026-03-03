import React from 'react'
import Child from './Child'
const Parent = () => {
  const data = [
    {id: 1, name: "Dhurander", age: 22},
    {id: 2, name: "Ashish kumar", age: 22},
  ]

  return (
    <>
      <h1>Parent Component</h1>
     
      <Child data={data} />
    </>
  )
}

export default Parent ;
