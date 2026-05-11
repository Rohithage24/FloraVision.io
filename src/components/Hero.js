import React from 'react'
import PlantImage1 from '../image/plant_0.png'
import '../CSS/Hero.css'
import ButtonDis from './ButtonDis'

const Hero = () => {
  return (
    <section className='section'>
      <div className='container position-relative'>
        <div className='row align-items-center g-5'>
          {/* ── Left Column ── */}
          <div className='col-lg-6'>
            <span className='hero-badge'>🌱 Nature Reimagined</span>

            <h1 className='hero-title'>Earth's Exhale</h1>

            <p className='hero-subtitle'>
              "Earth Exhale" symbolizes the purity and vitality of the Earth's
              natural environment and its essential role in sustaining life.
            </p>

            {/* CTA Buttons */}
            <div className='hero-cta-group'>
              <ButtonDis nameBut='Buy Now' />
              <button className='btn-flora-ghost'>
                <span className='play-circle'>▶</span>
                Live Demo
              </button>
            </div>

            {/* Review Card */}
            <div className='hero-review-card glass-effect'>
              <div className='reviewer-avatar'>RH</div>
              <div>
                <div className='reviewer-name'>Ronnie Hamill</div>
                <div className='reviewer-stars'>★★★★★</div>
                <p className='reviewer-text'>
                  I can't express how thrilled I am with my new natural plants!
                  They bring such a fresh and vibrant energy to my home.
                </p>
              </div>
            </div>
          </div>

          {/* ── Right Column — Featured Plant Card ── */}
          <div className='col-lg-6 d-flex justify-content-center justify-content-lg-end'>
            <div className='plant-card-wrapper'>
              {/* Image floats ABOVE the card, outside clip-path */}
              <div className='plant-image-box'>
                <img src={PlantImage1} alt='Plant' />
              </div>

              <div className='hero-plant-card glass-effect'>
                <div className='mid-card mt-3'>
                  <div className='plant-card-tag mt-4'>Indoor Plant</div>
                  <h3 className='plant-card-name'>Aglaonema plant</h3>
                  <ButtonDis nameBut='Buy Now' />
                </div>

                <div className='plant-card-dots'>
                  <span className='dot active'></span>
                  <span className='dot'></span>
                  <span className='dot'></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
