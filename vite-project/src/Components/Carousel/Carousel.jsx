import React from "react";
import { Carousel } from "react-responsive-carousel";
import classes from "./Carousel.module.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { img } from "./img/data";

function CarouselEffect() {
  return (
    <div>
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showIndicators={false}
        showThumbs={false}
      >
        {img.map((imageItemLink, index) => {
          return <img key={index} src={imageItemLink} alt="banner" />;
        })}
      </Carousel>
    </div>
  );
}

export default CarouselEffect;