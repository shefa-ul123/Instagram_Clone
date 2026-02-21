import React from 'react'
import Instagramtext from './assets/Instagramtext.png'
import { useNavigate } from 'react-router-dom'      
function Sidebar() {

  const navigate = useNavigate();
  return (
    <div className='m-3 position-fixed'>
      <img src={Instagramtext} alt="Instagram Text" className='logo-text'/>
      <div className='d-flex flex-column gap-3'>
        <div> <i className="bi bi-house-door-fill"></i> Home</div>
        <div> <i className="bi bi-search"></i> Search</div>
        <div> <i className="bi bi-compass"></i> Explore</div>
        <div> <i className="bi bi-collection-play"></i> Reels</div>
        <div> <i className="bi bi-chat-dots"></i> Messages</div>
        <div> <i className="bi bi-heart"></i> Notifications</div>
        <div> <i className="bi bi-file-plus"></i> Create</div>
        <div onClick={() => {navigate('/profile')}}> <i className="bi bi-person-circle"></i> Profile</div>
      </div>
      
      <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
        <div> <i className="bi bi-threads"></i> Threads</div>
        <div> <i className="bi bi-list"></i> More</div> 
      </div>
    </div>

    
  )
}

export default Sidebar
