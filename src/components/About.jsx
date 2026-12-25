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
            <h2 className='text-white text-[32px] sm:text-[48px] font-black leading-tight tracking-wide'>
              Introduction
            </h2>
          </motion.div>

          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className='mt-4 text-secondary text-[19px] max-w-3xl leading-[32px]'
          >
            I'm a learning full stack developer with skills in c,c++,java, and
            python, and in frontend like html, css,little javascript and flutter.
            I'm a quick learner and collaborate easily with groups to
            create efficient, scalable, and user-friendly solutions that helps solve
            real-world problems.
            Let's work together to bring your ideas to life!
          </motion.p>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
