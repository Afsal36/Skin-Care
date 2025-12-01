import React, { useState } from "react";

import head from "../../assets/about-head-shape.webp";
import about1 from "../../assets/banner-female-2.webp";
import about2 from "../../assets/discover-1.webp";

import client1 from "../../assets/brand-logo-1.png";
import client2 from "../../assets/brand-logo-2.png";
import client3 from "../../assets/brand-logo-3.png";
import client4 from "../../assets/brand-logo-4.png";
import client5 from "../../assets/brand-logo-5.png";
import client6 from "../../assets/brand-logo-6.png";

import team1 from '../../assets/team-1.webp'
import team2 from '../../assets/team-2.webp'
import team3 from '../../assets/team-3.webp'

function About() {
  const [quote, setQuote] = useState(
    "Quality oroducts at great prices. delivering the perfect mix of affordability and excelence. Each item ensures great value for money"
  );

  return (
    <>
      {/* About header */}
      <section className="about-glowing-section d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-md-start text-center">
              <p className="text-uppercase text-muted small mb-2">
                Introducing
              </p>
              <h1 className="fw-bold display-5">About Glowing</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="py-5">
        <div className="container text-center mb-5">
          <img src={head} alt="decorative leaf" />
          <h2 className="fw-bold">
            We strive to live compassion, <br /> kindness and empathy
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
            A lot of so-called enim pants out there are just sweatpants – they
            get baggy and lose their shape. Not ours. We crafted Glowing wear
            with premium fabrics and a perfect fit that stays true, wash after
            wash. Designed for everyday comfort, style, and confidence.
          </p>
        </div>

        {/* Face Image and Decsription */}
        <div className="container mb-5">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 about-img-1">
              <img
                src={about1}
                alt="About Glowing"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-md-6">
              <h4 className="fw-bold">
                Give your skin a healthy glow every day
              </h4>
              <p className="text-muted">
                Nourish your skin with radiant hydration. Our skincare
                essentials are crafted with premium ingredients to restore
                balance, enhance glow, and keep your complexion healthy every
                day. Experience the perfect blend of nourishment and luxury for
                a naturally luminous look.
              </p>
            </div>
          </div>
        </div>

        {/* Mission and product */}

        <div className="container">
          <div className="row align-items-center flex-md-row-reverse">
            <div className="col-md-6 mb-4 mb-md-0 about-img-1">
              <img src={about2} alt="Products" className="img-fluid rounded" />
            </div>
            <div className="col-md-6">
              <h4 className="fw-bold">Our Mission</h4>
              <p className="text-muted">
                We believe in healthy skin for everyone. Our products are
                thoughtfully crafted with high-quality ingredients to nourish,
                protect, and enhance your natural glow—because confidence starts
                with great skin. Discover the perfect fusion of science and
                nature for skincare that truly transforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intensive Client Logos Section */}

      <section className="container-fluid bg-light">
  <div className="container py-5 text-center">
    <div className="mx-auto" style={{ maxWidth: "800px" }}>
      <p className="fs-4 mb-4 fw-bold">{quote}</p>
    </div>

    {/* ONE ROW ONLY */}
    <div className="row justify-content-center align-items-center mt-5 gy-5">

      <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Quality products at great prices, delivering the perfect mix of affordability and excellence. Each item ensures great value for money"
          )
        }
        style={{ cursor: "pointer" }}
      >
        <img
          src={client1}
          alt="Goodness"
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

      <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Great beauty service! The experience was truly amazing, and I feel more confident and radiant with my beauty after every visit"
          )
        }
        style={{ cursor: "pointer" }}
      >
        <img
          src={client2}
          alt="Grand Golden Gallery"
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

       <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Amzing products. The results are so tranformative in texture and my face feels plum and healthy. Highly recommend! "
          )
        }
        style={{ cursor: "pointer" }}
      >
        <img
          src={client3}
          alt="Parker & Co"
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

       <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Quality products at great prices, delivering the perfect mix of affordability and excellence. Each item ensures great value for money"
          )
        }
        style={{ cursor: "pointer" }} >
        <img
          src={client4}
          alt="The Beast"
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

       <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Great beauty service! The experience was truly amazing, and I feel more confident and radiant with my beauty after every visit"
          )
        }
        style={{ cursor: "pointer" }}
      >
        <img
          src={client5}
          alt="THe Hayden"
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

       <div
        className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
        onClick={() =>
          setQuote(
            "Amzing products. The results are so tranformative in texture and my face feels plum and healthy. Highly recommend! "
          )
        }
        style={{ cursor: "pointer" }}
      >
        <img
          src={client6}
          alt="Good Mood "
          className="img-fluid"
          style={{
            maxHeight: "60px",
            objectFit: "contain",
          }}
        />
      </div>

    </div>
  </div>
</section>


   {/* Team Section */}
<section className="team-section">
  <h2 className="team-title">
    We pride ourselves on having a team of highly skilled
  </h2>

  <div className="team-row">

    {[
      { img: team1, name: "Slava Fedutik", role: "Founder, Chief Creative" },
      { img: team2, name: "Jennifer C.", role: "Founder & CEO" },
      { img: team3, name: "Andres", role: "Co Founder" },
    ].map((member, index) => (
      <div className="team-member" key={index}>
        <div className="team-image-wrapper">
          <img src={member.img} alt={member.name} className="team-image" />

          <div className="team-social">
            <a href="#"><i className="ri-instagram-line"></i></a>
            <a href="#"><i className="ri-twitter-x-line"></i></a>
            <a href="#"><i className="ri-facebook-line"></i></a>
            <a href="#"><i className="ri-youtube-line"></i></a>
          </div>
        </div>

        <h3 className="team-name">{member.name}</h3>
        <p className="team-role">{member.role}</p>
      </div>
    ))}

  </div>
</section>





    </>
  );
}

export default About;
