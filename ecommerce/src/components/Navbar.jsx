import React from 'react'

const Navbar = () => {
  return (
    <div className='parentdiv '>
        <div className="left">
            <h1>LifeStyle</h1>
        </div>
        <div className="center">
            <ul>
                <li>Mens</li>
                <li>Women</li>
                <li>Children</li>
                <li>Beauty</li>
            </ul>
        </div>
        <div className="middle">
            <input type="text" placeholder='Search' />
        </div>
        <div className="right">
            <button>SignIn</button>
            <button>Signout</button>
        </div>
        <div className="cart">
            cart
        </div>
        
    </div>
  )
}

export default Navbar