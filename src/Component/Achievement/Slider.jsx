import React from "react";
import { achievementImg } from "../../data";

const Slider = () => {
  return (
    <div className="achievement-grid">
      {achievementImg.map((item, index) => (
        <figure className="achievement-card" key={item.img}>
          <img
            src={item.img}
            alt={`Achievement certificate ${index + 1}`}
            loading="lazy"
          />
        </figure>
      ))}
    </div>
  );
};

export default Slider;
