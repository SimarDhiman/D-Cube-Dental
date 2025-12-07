import React from 'react';
import Header from '../components/Header';
import ToothMosaic from '../components/ToothMosaic';
  

export default function HomePage() {
    const dentalImgs = [
    "d1.jpg",
    "d2.jpeg",
    "d3.jpg",
    "d4.webp",
    "d5.jpeg",
    "d6.webp",
    "d7.jpeg",
    "d8.jpeg",
  ];

return (
<div>
<Header />


<main style={{ padding: '40px 20px', maxWidth: 1100, margin: '0 auto' }}>
<section id="hero" style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 32, alignItems: 'center' }}>
<div>
<h1 style={{ fontSize: 36, margin: 0 }}>Healthy smiles, gentle care</h1>
<p style={{ marginTop: 12, color: '#334155' }}>
Welcome to D Cube Dental Smile and Implant Clinic — booking a professional and comfortable dental appointment is just a few clicks away.
</p>


<div style={{ marginTop: 18 }}>
<a href="#book" className="dc-cta" style={{ textDecoration: 'none' }}>Book an Appointment</a>
</div>
</div>

 <div style={{ display: 'flex', justifyContent: 'center' }}>
    <ToothMosaic cols={22} rows={26} images={dentalImgs} />
 </div>
</section>

<section>
<div style={{ background: '#eef2ff', borderRadius: 12, padding: 20, textAlign: 'center' }}>
<h3 style={{ marginTop: 0 }}>Opening Hours</h3>
<p style={{ margin: 6 }}>Mon – Fri: 9:00 AM – 6:00 PM</p>
<p style={{ margin: 6 }}>Sat: 9:00 AM – 2:00 PM</p>
<p style={{ margin: 6 }}>Sun: Closed</p>
</div>
</section>


<section id="services" style={{ marginTop: 36 }}>
<h2>Our Services</h2>
<p>Basic checkups, teeth cleaning, fillings, orthodontics, and more.</p>
</section>
</main>


<footer style={{ borderTop: '1px solid #e6eef8', padding: 24, textAlign: 'center', marginTop: 40 }}>
© {new Date().getFullYear()} D Cube Dental Smile & Implant Clinic — All rights reserved.
</footer>
</div>
);
}