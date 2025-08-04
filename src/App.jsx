import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestion from './Suggestion'
function App() {
  
  return (
    <>
    <div className="d-flex insta vh-100">
      <div className='w-15 '> <Sidebar /> </div>
      <div className='w-60 pt-4'> <Feed /> </div>
      <div className='w-25 pt-5 '><Suggestion /> </div>
    </div>
       
    </>
  )
}

export default App
