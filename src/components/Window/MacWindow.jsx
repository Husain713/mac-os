import React from 'react'
import { Rnd } from 'react-rnd'
import './macwindow.css'

const MacWindow = ({Children, title}) => {
  return (
        <Rnd  
            default={{
                width: '450px',
                height: '500px',
                x: 300,
                y: 200
            }}
            bounds="window"
            >
            <div className="window">
                <div className="win-nav">
                    <div className="dots">
                        <div className="dot red"></div>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>
                    <div className="title">{title}</div>
                </div>
                <div className="content">
                    {Children}
                </div>
            </div>

        </Rnd>
  )
}

export default MacWindow
