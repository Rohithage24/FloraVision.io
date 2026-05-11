import React from "react";
import { FiShoppingBag } from 'react-icons/fi';
import "../CSS/PlantCard.css";
import PlantImage1 from "../image/plant_0.png"

const PlantCard = ({ plant }) => {
  return (
   <div className="plant-card-wrapper">

    {/* Image floats ABOVE the card, outside clip-path */}
    <div className="plant-image-box">
        <img src={plant.image} alt={plant.name} />
    </div>

    <div className="hero-plant-card glass-effect">
        <div className="plant-mid-card">
            <h3 className="plant-card-name">
                {plant.name}
            </h3>

            <p className="plant-card-desc">
                {plant.desc}
            </p>

            <div className="plant-card-bottom">
                <h4 className="plant-price">
                    Rs. {plant.price}/-
                </h4>

                <button className="cart-btn">
                    <FiShoppingBag />
                </button>
            </div>
        </div>
    </div>

</div>
  );
};

export default PlantCard;