import React from 'react'

const ButtonDis = ({nameBut}) => {
  console.log(nameBut);
  
  return (
    <div >
      <button className='explore-btn'>
        {nameBut}
      </button>
    </div>
  )
}

export default ButtonDis

