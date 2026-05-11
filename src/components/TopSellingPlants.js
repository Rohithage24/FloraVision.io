import '../CSS/TrendingSection.css'
import PlantCard from './PlantCard'

import Plant0 from '../image/plant_0.png'
import Plant1 from '../image/plant_1.png'
import Plant2 from '../image/plant_3.png'
import Plant3 from '../image/plant_4.png'
import Plant4 from '../image/plant_5.png'
import Plant5 from '../image/plant_6.png'

const plants = [
  {
    id: 1,
    name: 'Aglaonema plant',
    price: '300',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant0
  },
  {
    id: 2,
    name: 'Plantain Lilies',
    price: '380',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant1
  },
  {
    id: 3,
    name: 'Cactus',
    price: '250',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant2
  },
  {
    id: 4,
    name: 'Swiss cheese Plant',
    price: '400',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant3
  },
  {
    id: 5,
    name: 'Sansevieria plant',
    price: '450',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant4
  },
  {
    id: 6,
    name: 'Agave plant',
    price: '359',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: Plant5
  }
]

export default function TopSellingPlants() {
  return (
    <div className='section'>

      <div>
        <center className='title-box'>
          <h2 className='title'>Our Top Selling Plants</h2>
        </center>
      </div>

      <div className='container-plant'>
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>

    </div>
  )
}