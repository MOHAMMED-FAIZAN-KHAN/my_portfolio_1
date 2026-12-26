import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// About introduces you.
const About = () => {
  return (
    <>
      <div className='about-intro-slide'>
        <div className='about-copy relative z-10'>
          <motion.div variants={textVariant()}>
            <p className='about-eyebrow'>A developer with purpose</p>
            <h2 className='about-heading'>
              <span>ABOUT</span> ME
            </h2>
          </motion.div>

          <motion.div
            variants={fadeIn("", "", 0.1, 1)}
            className='about-panel'
          >
            <p className='about-lead'>
              I build practical, human-focused digital products that turn complex
              ideas into clear and useful experiences.
            </p>
            <p className='about-description'>
              I am a full-stack developer working across C, C++, Java, Python,
              JavaScript, Flutter, HTML, and CSS. I enjoy learning quickly,
              collaborating with teams, and creating scalable solutions that solve
              real-world problems.
            </p>
            <div className='about-highlights' aria-label='About highlights'>
              <div>
                <strong>FULL</strong>
                <span>Stack mindset</span>
              </div>
              <div>
                <strong>QUICK</strong>
                <span>To adapt</span>
              </div>
              <div>
                <strong>REAL</strong>
                <span>World solutions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
