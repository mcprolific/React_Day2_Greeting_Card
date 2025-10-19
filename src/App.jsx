import React from 'react'
import GreetingCard from './Component/GreetingCard'

const App = () => {
  return (
    <>
    <h1 style={{ textAlign:"center"}}>Welcome to NCC Greeting Cards</h1>
    <GreetingCard name="Saka Idris" message="Have a great day!" color= "Green" />
    <GreetingCard name="Animashaun Sefiu" message="Wishing you sucess and happiness!" color= "royalblue" />
    <GreetingCard name="Saka Ajayi" message="Kep smiling and stay positive!" color= "tomato" />
      
    </>
  )
}

export default App