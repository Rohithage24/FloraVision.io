import React from 'react'
import plantIcon from '../image/plant-pot_2609110.png'
import '../CSS/App.css'

const Footer = () => {
  return (
    <footer className='footer-section '>
      <div className='container-footer text-light '>
        <div className='  col-md-4'>
          <div className='footer-brand'>
            <img
              style={{ height: '80px', width: '80px', padding: '10px' }}
              src={plantIcon}
              alt='Plant'
            />
            <p>FloraVision.</p>
          </div>

          <p className='footer-tagline'>
            "From lush indoor greens to vibrant outdoor blooms, our plants are
            crafted to thrive and elevate your living environment."
          </p>
          <div className='world  col-md-8'>
            <p className='wd'>FB</p>
            <p className='wd'>TW</p>
            <p className='wd'>LI</p>
          </div>
        </div>
        <div className='col-md-4'>
          <div className='footer-heading '>Quick Link's</div>
          <a href='#' className='footer-link'>
            Home
          </a>
          <a href='#' className='footer-link'>
            Type's Of plant's
          </a>
          <a href='#' className='footer-link'>
            Contact
          </a>
          <a href='#' className='footer-link'>
            Privacy
          </a>
        </div>

        {/* Subscribe Section */}
        <div className='col-md-4 '>
          <div className='footer-heading'>For Every Update.</div>

          <div className='subscribe-box'>
            <input
              type='email'
              placeholder='Enter Email'
              className='subscribe-input'
            />

            <button className='subscribe-btn'>SUBSCRIBE</button>
          </div>

          <p className='footer-copy'>FloraVision © all right reserve</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
