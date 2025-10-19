import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { useLocation } from "react-router-dom";

function Stair(props) {
  let star = useRef(null);
  const location = useLocation();

  let pageRef = useRef(null);

  useGSAP(() => {
    gsap.set(star.current, { display: "block" });
    gsap.set(".stars", { height: "100%", y: "0%" });

    let tl = gsap.timeline();

    tl.from(star.current, {
      display: "block",
    });

    tl.from(".stars", {
      height: 0,
      stagger: {
        amount: -0.2,
      },
    });

    tl.to(".stars", {
      y: "100%",
      stagger: {
        amount: -0.2,
      },
    });
    tl.to(star.current, {
      display: "none",
    });
    tl.to(".stars", {
      y: "0%",
    });

    gsap.from(pageRef.current, {
      opacity: 0,
      delay: 1.3,
      duration: 0.8,
      scale: 1.05
    });

  }, [location.pathname]);
  return (
    <div>
      <div
        ref={star}
        className="h-screen fixed z-30 w-screen overflow-x-hidden overflow-y-hidden"
      >
        <div className="h-full flex justify-center w-full">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`stars h-full z-20 w-1/5 bg-black`}></div>
          ))}
        </div>
      </div>
      <div ref={pageRef}>{props.children}</div>
    </div>
  );
}

export default Stair;
