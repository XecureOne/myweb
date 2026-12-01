// src/Components/Intro.jsx
import React, { useEffect } from "react";
import gsap from "gsap";
import logo from "../assets/blacklogo.png";

const Intro = ({ onFinish }) => {
  useEffect(() => {
    // About 1.3 s in total (it was about 7 s). Content is never held back longer than this.
    const tl = gsap.timeline({ onComplete: onFinish });
    tl.fromTo(
      ".intro-text .preloader .circle-logo-intro",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.4 },
      0
    )
      .fromTo(
        ".intro-text .preloader .title",
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.4 },
        0.1
      )
      .fromTo(
        ".intro-text .title .heading1 span",
        { color: "#fff" },
        { color: "#8d8dda", duration: 0.3 },
        0.4
      )
      .to(".intro-text", { opacity: 0, duration: 0.3 }, "+=0.3");

    return () => tl.kill();
  }, [onFinish]);

  return (
    <div className="intro-text">
       <div className="preloader">
           <div className="circle-logo-intro">
               <img src={logo} alt="" />
           </div>
           <div className="title">
              <div className="intro-title">
                  <h1 className="heading1">Xecure<span>One</span></h1>
                </div>
              </div>
       </div>
    </div>
  );
};

export default Intro;
