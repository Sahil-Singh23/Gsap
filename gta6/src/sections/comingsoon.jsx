import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";

export const ComingSoon = () => {
  //   useGSAP(() => {
  //     const maskTimeline = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: "#art",
  //         start,
  //         end: "bottom center",
  //         scrub: 1.5,
  //         pin: true,
  //       },
  //     });
  //   });

  useGSAP(() => {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "50% 45%",
        end: "50% 0%",
        markers: true,
        scrub: 1,
        pin: true,
      },
    });
    tl.to(
      ".hero-container",
      {
        scale: 1,
      },
      "anim"
    ).from(
      ".gtaMask",
      {
        scale: 270,
        opacity: 1,
      },
      "anim"
    );
  });
  return (
    <div>
      <div id="art">
        <img src="/coming-page.png" width={200}></img>
        <img src="/gtawhite.svg" className="gtasvg"></img>
        <img src="/gtaMask.png" className="gtaMask"></img>
        <div className="coming-text">
          <p>COMING</p>
          <p>MAY 26</p>
          <p>2026</p>
        </div>
      </div>
    </div>
  );
};
