import React, { useState } from 'react'
import plantIcon from '../image/plant-pot_2609110.png'
import '../CSS/Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='flora-navbar navbar navbar-expand-lg'>
      <div className='container'>
     
        <a className='flora-brand navbar-brand' href='#'>
          <span className='brand-icon'>
            <img
              style={{ height: '35px', width: '35px' }}
              src={plantIcon}
              alt='Plant'
            />
          </span>
          FloraVision.
        </a>

       
        <button
          className='navbar-toggler'
          type='button'
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon'></span>
        </button>

       
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className='navbar-nav mx-auto gap-1'>
            <li className='nav-item'>
              <a className='flora-nav-link nav-link' href='#'>
                Home
              </a>
            </li>

            <li className='nav-item dropdown flora-dropdown z-3'>
              <a
                className='flora-nav-link nav-link dropdown-toggle'
                href='#'
                role='button'
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                Plants Type <i class="bi bi-caret-down-fill"></i>
              </a>

              <ul className='dropdown-menu flora-dropdown-menu z-3'>
                <li>
                  <a className='dropdown-item' href='#'>
                    Indoor Plants
                  </a>
                </li>
                <li>
                  <a className='dropdown-item' href='#'>
                    Outdoor Plants
                  </a>
                </li>
                <li>
                  <a className='dropdown-item' href='#'>
                    Succulents
                  </a>
                </li>
                <li>
                  <a className='dropdown-item' href='#'>
                    Desk Plants
                  </a>
                </li>
                <li>
                  <a className='dropdown-item' href='#'>
                    Air Purifiers
                  </a>
                </li>
              </ul>
            </li>

            <li className='nav-item'>
              <a className='flora-nav-link nav-link' href='#'>
                More
              </a>
            </li>

            <li className='nav-item'>
              <a className='flora-nav-link nav-link' href='#'>
                Contact
              </a>
            </li>
          </ul>


          <div className='navbar-icons'>
            <button className='nav-icon-btn' title='Search'>
              <i class='bi bi-search'></i>
            </button>
            <button
              className='nav-icon-btn'
              title='Cart'
              style={{ position: 'relative' }}
            >
              <i class='bi bi-bag'></i>
              <span className='cart-badge'>3</span>
            </button>
            <button className='nav-icon-btn' title='Menu'>
              <i class='bi bi-justify-right'></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
