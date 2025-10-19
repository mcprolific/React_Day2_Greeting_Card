import React from 'react'
import "./GreetingCard.css"

const GreetingCard = ({ name, message, color}) => {
  return (
    <div className='greet-card' style={{ background: color }}>
      <h2 className='greet-name'>Hello, {name}</h2>
      <p className='greet-msg'>{message}</p>
    </div>
  )
}

export default GreetingCard