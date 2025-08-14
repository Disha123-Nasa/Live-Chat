import React from "react";
import "./Card.css";

const Card = ({ image, title, subtitle, rating, reviews, price, oldPrice }) => {
  return (
    <div className="course-card">
      <img src={image} alt={title} className="course-image" />
      <div className="course-content">
        <h3 className="course-title">{title}</h3>
        <p className="course-subtitle">{subtitle}</p>
        <div className="course-rating">
          ⭐ {rating} <span>({reviews})</span>
        </div>
        <div className="course-price">
          <span className="new-price">${price}</span>
          <span className="old-price">${oldPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;

