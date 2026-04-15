import React from 'react'
import img1 from './assets/2kw.jpeg'
import img2 from './assets/3kw.jpeg'
import img3 from './assets/10kw.jpeg'

function Home() {
  return (
    <div className='Home'>
    <div className='material'>
    <div className="twokw">
     <img src={img1} className='image'/>
     <h1>2 Kilo Watt <h4>only TATA,Adani (4 Pannels)</h4></h1>
     <h1>1,55,000 ₹</h1>
     <h1>Subsidy:60,000 ₹ </h1>
     <h1>Amount:95,000 ₹</h1>
     <h1>Generated Units:240U</h1>
     <button onClick={()=>console.log("added")} className='btn1'>Add To Cart</button><button className='btn2'>Buy Now</button>

    </div>
    
    </div>
    <div className='material'>
    <div className="twokw">
     <img src={img2} className='image'/>
     <h1>3 Kilo Watt <h4>only TATA,Adani (6 Pannels)</h4></h1>
     <h1>2,10,000 ₹</h1>
     <h1>Subsidy:78,000 ₹ </h1>
     <h1>Amount:1,32,000 ₹</h1>
     <h1>Generated Units:360U</h1>
     <button onClick={()=>console.log("added")} className='btn1'>Add To Cart</button><button className='btn2'>Buy Now</button>
    </div>
    </div>
    <div className='material'>
    <div className="twokw">
     <img src={img3} className='image'/>
     <h1>5 Kilo Watt <h4>only TATA,Adani (10 pannels)</h4></h1>
     <h1>3,20,000 ₹</h1>
     <h1>Subsidy:78,000 ₹ </h1>
     <h1>Amount:2,42,000 ₹</h1>
     <h1>Generated Units:550U</h1>
     <button onClick={()=>console.log("added")} className='btn1'>Add To Cart</button><button className='btn2'>Buy Now</button>

    </div>
    </div>
    
    </div>
   
  )
}

export default Home