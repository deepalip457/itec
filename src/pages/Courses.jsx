import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search, Clock3 } from "lucide-react";
import { courses } from "../data";
import Reveal from "../components/Reveal";
export default function Courses() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(courses.map((c) => c.category))];
  const filtered = useMemo(
    () =>
      courses.filter(
        (c) =>
          (category === "All" || c.category === category) &&
          `${c.title} ${c.desc} ${c.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category],
  );
  return (
    <>
      <section className="page-hero">
        <div className="eyebrow blue-eyebrow">FIND YOUR LEARNING PATH</div>
        <h1>
          Choose a skill.
          <br />
          <em>Change your story.</em>
        </h1>
        <p>
          Explore practical courses designed to help you build useful skills and
          take the next step.
        </p>
      </section>
      <section className="section course-list-section">
        <div className="course-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses..."
            />
          </div>
          <div className="filter-row">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={category === c ? "filter active" : "filter"}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="course-grid all-courses">
          {filtered.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04}>
              <Link className="course-card" to={`/courses/${c.id}`}>
                <div className={`course-icon ${c.color}`}>
                  <span>{c.icon}</span>
                </div>
                <span className="course-category">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="course-card-bottom">
                  <span>
                    <Clock3 size={14} /> {c.duration}
                  </span>
                  <span className="round-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            No courses match your search. Try another keyword or category.
          </div>
        )}
      </section>
    </>
  );
}
