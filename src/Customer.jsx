import React from 'react'
import img1 from './assets/img1.jpg.jpeg'
import img2 from './assets/img2.jpg.jpeg'
import img3 from './assets/img3.jpg.jpeg'
import img4 from './assets/img4.jpg.jpeg'

function Customer() {
  return (
    <>
   
 
    <div id='faq' className="faq">
      
    <h1 className="faq">Frequently asked QUestions (FAQs)</h1>
    <div className="details">
      <details>
        <summary>Is it fully available under a loan option</summary>
        <p>Yes, it is fully available provided you have a good CIBIL score and are below 60 years of age.</p>
      </details>

      <details>
        <summary>How much time will it take for the loan to be processed?</summary>
        <p>The process typically takes around 15 days.</p>
      </details>

      <details>
        <summary>Do you offer customer support services?</summary>
        <p>Yes, we provide 24/7 support.</p>
      </details>
      <details>
        <summary>How many days of warranty do you provide for the panels?</summary>
        <p>The panels are covered by a warranty period of 5 years.</p>
      </details>

    </div>
    <h1 className="customerimag">Happy Customer Images</h1>
    <div className="cimg">
    <img src={img1} className='i1' />
    <img src={img3} className='i1'/>
    <img src={img4} className='i1'/>
    <img src={img2} className='i1 i2'/>



    </div>
    <h1 className="hun">Our company has successfully delivered panel installation solutions to over 100 customers.</h1>
    </div>
 
    </>
  )
}

export default Customer