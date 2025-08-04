 import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Suggestion from './Suggestion.jsx'
import Feed from './Feed.jsx'
import Profile from './Profile.jsx'
import Counterpage from './Counterpage.jsx'
import Parent from './Parent.jsx'
 


const router = createBrowserRouter(
  [
    {
      path : "/",
      element : <App/>
    },
    {
      path : "/suggestion",
    element : <Suggestion/>
    },
    {
    path : "/feed",
    element : <Feed/>
    },
    {
    path : "/profile",
    element : <Profile/>
    },
    {
      path: "/counter",
      element: <Counterpage />
    },
    {
      path: "/parent",
      element: <Parent />
    }
  
  ]

)

createRoot(document.getElementById('root')).render(
      <RouterProvider router={router}/>
 )
