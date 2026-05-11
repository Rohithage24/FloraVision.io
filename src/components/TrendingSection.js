import React from 'react';
import '../CSS/TrendingSection.css';
import { FiShoppingBag } from 'react-icons/fi';
import ButtonDis from './ButtonDis';
import Plant1 from '../image/plant_1.png'
import Plant2 from '../image/plant_2.png'

const plants = [
  {
    id: 1,
    title: 'For Your Desks Decorations',
    description:
      'I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!',
    price: 'Rs. 599/-',
    image:Plant1,
    reverse: false,
  },
  {
    id: 2,
    title: 'For Your Desks Decorations',
    description:
      'The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming',
    price: 'Rs. 399/-',
    image: Plant2,
    reverse: true,
  },
];

const TrendingSection = () => {
  return (
    <section className="section">
      <div className="overlay"></div>

      <div className="container">
       <center className='title-box'><h2 className="title">
          Our Trendy plants
        </h2></center> 

        <div className="plants-wrapper">
          {plants.map((plant) => (
            <div
              className={`plant-card glass-effect ${plant.reverse ? 'reverse' : ''}`}
              key={plant.id}
            >
              <div className="plant-image col-md-4">
                <img src={plant.image} alt="plant" />
              </div>

              <div className="plant-content col-md-8">
                <h3>{plant.title}</h3>

                <p>{plant.description}</p>

                <h2>{plant.price}</h2>

                <div className="buttons">
                  <ButtonDis nameBut="Explore"/>
                 

                  <button className="cart-btn">
                    <FiShoppingBag />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;