import React from 'react'
import './nav.css'
import DateAndTime from './DateAndTime'

const Nav = () => {
  return (
    <div className='nav'>
        <div className="left">
            <div className='nav-icon'><img src='/navbar-icons/apple.svg' alt='' /></div>
            <div className='nav-item'>Husain Shaikh</div>
            <div className='nav-item'>Finder</div>
            <div className='nav-item'>File</div>
            <div className='nav-item'>Edit</div>
            <div className='nav-item'>View</div>
            <div className='nav-item'>Go</div>
            <div className='nav-item'>Window</div>
            <div className='nav-item'>Help</div>
        </div>
        <div className="right">
            <div  className='nav-icon'><img src='/navbar-icons/wifi.svg' alt=''/></div>
            <div  className='nav-icon'><img src='/navbar-icons/volume.svg' alt=''/></div>
            <div  className='nav-icon'><img src='/navbar-icons/search.svg' alt=''/></div>
            <div className='nav-item'><DateAndTime /></div>
        </div>
    
    </div>
  )
}

export default Nav
