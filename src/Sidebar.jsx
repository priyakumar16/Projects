import React from 'react'
import Logo from './assets/logo.png'
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {

  const  navigate = useNavigate();

  return (
    <>
    <div className='position-fixed vh-100 '>
        <div>
        <img src={Logo} alt='Logo' className='logo' title='logo' />
        </div>
        <div className="menulist">
          <ul className='sidebarlist'>
            <li><i className="bi bi-houses-fill"></i>   Home</li>
            <li><i className="bi bi-search-heart"></i> Search </li>
            <li><i className="bi bi-compass"></i> Explore</li>
            <li><i className="bi bi-camera-reels"></i> Reels</li>
            <li><i className="bi bi-chat-left-heart-fill"></i> Messages</li>
            <li> <i className="bi bi-chat-left-heart-fill"></i> Notifications </li>
            <li onClick={()=>navigate('/profile')}><i className="bi bi-person-lines-fill"></i> Profile </li>
          </ul>
          <ul className='sidebarlist position-fixed bottom-0'>
            <li><i className="bi bi-list"></i> More </li>
            <li><i className="bi bi-threads-fill"></i> Also for Meta</li> 
          </ul>
        </div>
    </div>
    

    </>
  )
}

export default Sidebar