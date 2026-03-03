import React from 'react'

const Child = ({data}) => {

  console.log(data);
  return (
    <>
    <div>
      {data?.map((item) => {
        return (
          <div key={item.id}>
            <h1>ID: {item.id}</h1>
            <h2>Name: {item.name}</h2>
            <h3>Age: {item.age}</h3>
          </div>
        )
       })
      }
    </div>
    </>
  );
}

export default Child
