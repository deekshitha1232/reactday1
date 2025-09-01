import React from 'react'
import Admin from './Admin'
import User from './user'

const Role = () => {
    let role =prompt("enter role")
    let drole="admin"
    if (role===drole){
        return <Admin/>
    }
else{
    return <User/>
}
  
}

export default Role