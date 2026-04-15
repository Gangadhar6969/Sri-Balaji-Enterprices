import React from 'react'
import img1 from './assets/logo.png'
import img2 from './assets/company.png'
function Navbar() {
  return (
   <div class="navbar">
  <div class="logo"><img src={img1} /></div>
  <div class="comp">
  <img src={img2} className='company' ></img>
  <h2 className='name'><i><b>SRI BALAJI ENTERPRICES</b></i></h2></div>
  <div class="menu">
    <a href="material"><b>Home</b></a>
   
    <a href="#faq"><b>Customers</b></a>
    <a href="#foot"><b>Contacts</b></a>
    <a href='#'><b>🛒</b></a>
  </div>
  
</div>
  )
}

export default Navbar