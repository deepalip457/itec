import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import { courses } from "../data";
export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);
  if (!course)
    return (
      <section className="section empty-state">
        Course not found. <Link to="/courses">Browse all courses</Link>
      </section>
    );
  return (
    <>
      <section className="page-hero detail-hero">
        <div className="eyebrow blue-eyebrow">{course.category} COURSE</div>
        <h1>
          {course.title.split(" ").slice(0, -1).join(" ")}
          <br />
          <em>{course.title.split(" ").slice(-1)}</em>
        </h1>
        <p>{course.desc}</p>
        <div className="detail-meta">
          <span>
            <Clock3 size={16} />
            {course.duration}
          </span>
          <span>
            <GraduationCap size={17} />
            {course.level}
          </span>
        </div>
        <Link className="btn primary" to="/contact">
          Enquire about this course <ArrowRight size={18} />
        </Link>
      </section>
      <section className="section detail-content">
        <div>
          <div className="eyebrow blue-eyebrow">WHAT YOU'LL LEARN</div>
          <h2>
            Build skills
            <br />
            <em>step by step.</em>
          </h2>
          <p className="detail-intro">
            This course combines core concepts with guided practice to help you
            build confidence and apply what you learn.
          </p>
        </div>
        <div className="syllabus-card">
          <h3>Course learning modules</h3>
          {course.skills.map((s, i) => (
            <div className="syllabus-row" key={s}>
              <span className="module-num">0{i + 1}</span>
              <b>{s}</b>
              <CheckCircle2 size={18} />
            </div>
          ))}
        </div>
      </section>
      <section className="section final-cta">
        <div className="eyebrow blue-eyebrow">TAKE THE FIRST STEP</div>
        <h2>
          Let's plan your
          <br />
          <em>learning journey.</em>
        </h2>
        <Link className="btn primary" to="/contact">
          Contact ITEC <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
