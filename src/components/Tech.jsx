import React, { useEffect } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { technologies, coreSkills } from "../constants";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Tech = () => {
  useEffect(() => {
    gsap.fromTo(
      ".tech-icon",
      {
        opacity: 0,
        y: 80
      },
      {
        opacity: 1,
        y: 0,
        duration: 2.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".tech-icons-wrapper",
          start: "top 80%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <section>
      <div className="mb-14 text-center">
        <p className={styles.sectionSubText}>What I work with</p>
        <h2 className={styles.sectionHeadText}>Skills & Tools.</h2>
      </div>
      <ul className="tech-icons-wrapper flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 list-none">
        {technologies.map(({ name, icon }) => (
          <li className="tech-icon w-24 sm:w-28 flex flex-col items-center gap-3" key={name}>
            <img src={icon} alt="" className="w-16 h-16 sm:w-20 sm:h-20 object-contain" />
            <span className="text-secondary text-[13px] sm:text-[14px] text-center">{name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-center text-secondary text-[16px] leading-[28px]">
        Also: {coreSkills.join(" · ")}
      </p>
    </section>
  );
};

export default SectionWrapper(Tech, "");
