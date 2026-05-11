import React from 'react'
import PlantImage1 from '../image/plant_0.png'

const OurBest = () => {
  return (
    <div className='section'>
      <div>
        <center className='title-box'>
          <h2 className=' title'>Our Best o2</h2>
        </center>
      </div>

      <div className='card-our glass-effect'>
        <div className='card-image'>
          <img src={PlantImage1} alt='Plant' />
        </div>

        <div className='ceard-text'>
          <h1>We Have Small And Best 02 Plants Collection's</h1>

          <div className='card-sub-text'>
            <p>
              Oxygen-producing plants, often referred to as "O2 plants," are
              those that release oxygen into the atmosphere through the process
              of photosynthesis.
            </p>

            <p>
              Many plants can help filter out pollutants and toxins from the
              air, such as formaldehyde, benzene, and trichloroethylene. This
              makes the air cleaner and healthier to breathe.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OurBest
