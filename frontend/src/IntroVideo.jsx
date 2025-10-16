import React, { useState } from "react";
import "./IntroVideo.css";

function IntroVideo({ onFinish }) {
  const [isOpening, setIsOpening] = useState(false);
  const [playIntro2, setPlayIntro2] = useState(false);

  const handleClick = () => {
    setIsOpening(true);
    setPlayIntro2(true); 
  };

  return (
    <div className={`intro-container ${isOpening ? "door-open" : ""}`}>

      {!playIntro2 && (
        <video
          className="intro-video"
          src="/intro.mp4"
          autoPlay
          loop
          muted
          playsInline
        ></video>
      )}

      {playIntro2 && (
        <video
          className="intro-video"
          src="/intro2.mp4"
          autoPlay
          muted
          playsInline
          onEnded={onFinish}
        ></video>
      )}

      <div className="intro-overlay" />

      {!playIntro2 && (
        <div className="intro-content">
          <h1 className="intro-title"></h1>
          <p className="intro-subtitle"></p>
          <button className="intro-button" onClick={handleClick}>
            무한성으로 입장하기
          </button>
        </div>
      )}

      {/* 문 */}
      {!playIntro2 && (
        <>
          <div className="door left-door">
            <div className="door-glow"></div>
          </div>
          <div className="door right-door">
            <div className="door-glow"></div>
          </div>
        </>
      )}
    </div>
  );
}

export default IntroVideo;
