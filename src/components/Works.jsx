import React, { useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";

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

const Works = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");

  const categories = ["All", ...new Set(projects.map((project) => project.category))];

  const visibleProjects = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const searchableText =
        `${project.name} ${project.description} ${project.category} ${project.tags
          .map((tag) => tag.name)
          .join(" ")}`.toLowerCase();

      return matchesCategory && searchableText.includes(normalizedSearch);
    });

    if (sortOrder === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [activeCategory, searchTerm, sortOrder]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh(true));
    return () => window.cancelAnimationFrame(frame);
  }, [visibleProjects]);

  return (
    <div className='work-showcase' id='work'>
      <div
        className='work-track-viewport'
        role='region'
        aria-label='Selected work'
      >
        <h2 className='work-showcase-heading'>My Works and Projects</h2>

        <div className='work-controls' aria-label='Project controls'>
          <div className='work-filter-list'>
            {categories.map((category) => (
              <button
                type='button'
                key={category}
                className={`work-filter-button${
                  activeCategory === category ? " active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className='work-sort-tools'>
            <label className='work-search'>
              <span className='sr-only'>Search projects</span>
              <input
                type='search'
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder='Search projects'
              />
            </label>
            <label className='work-sort'>
              <span className='sr-only'>Sort projects</span>
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value='featured'>Featured</option>
                <option value='name'>Name A-Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className='work-dots' aria-hidden='true'>
          {visibleProjects.map((project, index) => (
            <i
              className={`work-dot${index === 0 ? " on" : ""}`}
              key={project.name}
            />
          ))}
        </div>

        {visibleProjects.length ? (
          <div className='work-track'>
            {visibleProjects.map((project, index) => (
              <ProjectPanel
                key={project.name}
                index={index}
                {...project}
              />
            ))}
          </div>
        ) : (
          <div className='work-empty-state'>
            <p>No projects match that search.</p>
            <button type='button' onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "work");
