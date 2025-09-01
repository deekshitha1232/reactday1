import React from 'react'

const Prop = ({abc,name,age,person}) => {
  return (
    <div>her name is {name}
    <p>age is {age}</p>
    <p>
        {person.map((d)=>(<p>{d.old}</p>))}
    </p>
    </div>
  )
}

export default Prop