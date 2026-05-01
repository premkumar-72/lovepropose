import React from "react";
import confetti from "canvas-confetti";
import "./App.css";

export default function App() {
  
  function handleNoButton() {
    let buttons = document.getElementsByClassName("mc")[0];
    let nobutt = document.getElementsByClassName("button2")[0];

    let buttonsRect = buttons.getBoundingClientRect();
    let norect = nobutt.getBoundingClientRect();

    let i = Math.floor(Math.random() * (buttonsRect.width - (norect.width *2)));
    let j = Math.floor(Math.random() * (buttonsRect.height - (norect.height *2)));

    nobutt.style.left = i + "px";
    nobutt.style.top = j + "px";
  }

  
  const handleYesClick = () => {
    let s = document.getElementsByClassName("s")[0];
    s.innerText="I Love U Too";
    s.classList.add("re");
    let buttons = document.getElementsByClassName("mc")[0];
    buttons.classList.add("scon")

    let head = document.getElementsByClassName("head")[0];
    head.style.display="none";


   
    const duration = 10* 1000;  
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  return (
    <div className="main">
      <div className="mc">
        <h1 className="head">This is For u my Sweet Heart</h1>
        <h1 className="s">Do u love me ?</h1>

        <div className="buttons">
          <div onClick={handleYesClick} className="button1">Yes</div>
          <div onMouseOver={handleNoButton} className="button2">No</div>
        </div>
      </div>
    </div>
  );
}