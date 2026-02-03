// import React from 'react'

// const App = () => {

//   const user = 'Ankit'
//   const age = 23


//   return (
//     <div>
//       <h1>hey guys, i am {user}</h1>
//       <h2>and i am {age} year old</h2>
//     </div>
//   )
// }

// export default App

import React from 'react'
import Card from './component/Card'
import Navbar from './component/Navbar'

function App() {
  return (
    <div>
      <Card />
      <Card />
      <Card />
      <Navbar />
      

    </div>
  )
}

export default App

