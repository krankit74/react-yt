import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Ashish' age={24} img='https://images.unsplash.com/photo-1769117438355-a418184cddcf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMDh8fHxlbnwwfHx8fHw%3D'/>         {/* Card tag is just like a function call having an argument */} 
      <Card user='Amit' age={24} img='https://plus.unsplash.com/premium_photo-1769021898390-dee6df80f518?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMzF8fHxlbnwwfHx8fHw%3D'/>
    </div>
  )
}

export default App


