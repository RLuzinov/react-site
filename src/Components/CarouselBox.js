import React, { Component } from "react";
import { Carousel } from "react-bootstrap";
import cartOne from "../assets/bg-1.png";
import cartTwo from "../assets/bg-2.jpg";
import cartThree from "../assets/bg-3.jpg";

export default class CarouselBox extends Component {
  render() {
    return (
      <Carousel>
        <Carousel.Item>
          <img className="cariusel-image" src={cartOne} alt="Forest" />
          <Carousel.Caption>
            <h3>Forest image</h3>
            <p>
              Топ-5 направлений, где соотношение цены и впечатлений сложно
              превзойти
            </p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="cariusel-image" src={cartTwo} alt="City" />
          <Carousel.Caption>
            <h3>City image</h3>
            <p>
              Топ-5 направлений, где соотношение цены и впечатлений сложно
              превзойти
            </p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="cariusel-image" src={cartThree} alt="Beach" />
          <Carousel.Caption>
            <h3>Beach image</h3>
            <p>
              Топ-5 направлений, где соотношение цены и впечатлений сложно
              превзойти
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    );
  }
}
