import React from 'react';
import blog1 from '../assets/blog1.jpg';
import i2 from '../assets/i2.png';
import i1 from '../assets/i1.png';
import '../styles/Home.css'

function HomeCarousel() {
    return (
        <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000" style={{ marginTop: '68px' }}>
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={blog1} className="d-block w-100" style={{ height: '482px', objectFit: 'cover' }} alt="Slide 1" />
                </div>
                <div className="carousel-item">
                    <img src={i2} className="d-block w-100" style={{ height: '482px', objectFit: 'cover' }} alt="Slide 2" />
                </div>
                <div className="carousel-item">
                    <img src={i1} className="d-block w-100" style={{ height: '482px', objectFit: 'cover' }} alt="Slide 3" />
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
}

export default HomeCarousel;
