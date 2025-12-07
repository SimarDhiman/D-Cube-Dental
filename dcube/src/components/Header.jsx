import React from 'react';
import './Header.css';
import logo from '../images/logo_test.png';


export default function Header() {
return (
<header className="dc-header">
<div className="dc-container">
<div className="dc-logo"><img src={logo} alt="LOGO_DCUBE" /> Cube</div>
{/* <div>Dental Smile & Implant Clinic</div> */}


<nav className="dc-nav">
<a href="#home">Home</a>
<a href="#services">About</a>
<a href="#about">Services</a>
<a href="#contact">Contact</a>
<button className="dc-cta">Book Appointment</button>
</nav>


<button className="dc-hamburger" aria-label="menu">☰</button>
</div>
</header>
);
}