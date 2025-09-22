/* eslint-disable no-unused-vars */
import React from 'react'
import logo from '../assets/logo.svg'
function Header() {
  return (
    <div className='Header'>
      <div>
        <p>My balance</p>
        <h2>$921.48</h2>
      </div>
        <img src={logo} alt="" />
    </div>
  )
}

export default Header
