import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectPanel = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => (
  <article className='work-panel'>
    <div
      className='work-panel-photo'
      style={{ backgroundImage: `url("${image}")` }}
      aria-hidden='true'
    />

    <div className='work-panel-top' aria-hidden='true'>
      <strong>{String(index + 1).padStart(2, "0")}</strong>
      <span>Work</span>
    </div>

    <div className='work-panel-ghost' aria-hidden='true'>
      {String(index + 1).padStart(2, "0")}
    </div>

    <div className='work-device' aria-hidden='true'>
      <div className='work-device-screen'>
        <img
          src={image}
          alt=''
          loading='lazy'
          decoding='async'
        />
        <span className='work-device-kicker'>
          {tags.map((tag) => tag.name).join(" · ")}
        </span>
        <strong>{name.trim()}</strong>
      </div>
    </div>

    <div className='work-panel-info'>
      <span className='work-panel-tags'>
        {tags.map((tag) => tag.name).join(" / ")}
      </span>
      <h3 className={name.trim().length > 24 ? "work-title-long" : undefined}>
        {name.trim()}
      </h3>
      <p>{description}</p>
      <a
        className='work-repo-link'
        href={source_code_link}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`View ${name.trim()} source code on GitHub`}
      >
        <img src={github} alt='' />
        <span>View repo</span>
        <span aria-hidden='true'>↗</span>
      </a>
    </div>
  </article>
);

const Works = () => (
  <div className='work-showcase' id='work'>
    <div className='work-intro'>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='work-intro-copy'
      >
        Following projects showcases my skills and experience through
        real-world examples of my work. Each project is briefly described with
        links to code repositories and live demos in it. It reflects my ability
        to solve complex problems, work with different technologies, and manage
        projects effectively.
      </motion.p>
    </div>

    <div
      className='work-track-viewport'
      role='region'
      aria-label='Selected work'
    >
      <div className='work-dots' aria-hidden='true'>
        {projects.map((project, index) => (
          <i
            className={`work-dot${index === 0 ? " on" : ""}`}
            key={project.name}
          />
        ))}
      </div>

      <div className='work-track'>
        {projects.map((project, index) => (
          <ProjectPanel
            key={project.name}
            index={index}
            {...project}
          />
        ))}
      </div>
    </div>
  </div>
);

export default SectionWrapper(Works, "");
