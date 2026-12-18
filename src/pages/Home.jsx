import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ChartNoAxesCombined,
  Palette,
  Play,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import Scene from "../components/Scene";
import Reveal from "../components/Reveal";
import { courses, stats } from "../data";
const icons = [Code2, ChartNoAxesCombined, Palette];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" /> THE NEXT STEP STARTS HERE
          </div>
          <h1>
            Learn skills.
            <br />
            <em>Build your future.</em>
          </h1>
          <p className="hero-lead">
            A smarter way to learn technology, creativity and business skills —
            with practical training designed for the real world.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/courses">
              Explore courses <ArrowRight size={18} />
            </Link>
            <Link className="text-link" to="/about">
              <span className="play-icon">
                <Play size={13} fill="currentColor" />
              </span>{" "}
              Discover ITEC
            </Link>
          </div>
          <div className="hero-note">
            <span className="avatar-stack">
              <i>I</i>
              <i>T</i>
              <i>E</i>
            </span>
            <span>Practical learning · Career-focused skills</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <Scene />
          <div className="float-card card-code">
            <span className="mini-icon">
              <Code2 size={16} />
            </span>
            <span>
              <b>Build real projects</b>
              <small>Learn by doing</small>
            </span>
          </div>
          <div className="float-card card-growth">
            <span className="growth-symbol">↗</span>
            <span>
              <b>Grow your skills</b>
              <small>One step at a time</small>
            </span>
          </div>
          <div className="hero-tag">
            <Sparkles size={14} /> FUTURE READY
          </div>
        </div>
        <div className="hero-bottom">
          <span>01 / 04</span>
          <span className="scroll-line" /> SCROLL TO EXPLORE
        </div>
      </section>
      <section className="stats-strip">
        {stats.map((s, i) => (
          <div key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
      <section className="section courses-section">
        <div className="section-head">
          <div>
            <div className="eyebrow blue-eyebrow">WHAT YOU CAN LEARN</div>
            <h2>
              Skills that move
              <br />
              you <em>forward.</em>
            </h2>
          </div>
          <Link className="text-link blue-link" to="/courses">
            View all courses <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="course-grid">
          {courses.slice(0, 3).map((c, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={c.id} delay={i * 0.1}>
                <Link className="course-card" to={`/courses/${c.id}`}>
                  <div className={`course-icon ${c.color}`}>
                    <Icon size={23} />
                  </div>
                  <span className="course-category">{c.category}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="course-card-bottom">
                    <span>
                      {c.duration} · {c.level}
                    </span>
                    <span className="round-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="feature-band">
        <div className="feature-art">
          <div className="feature-orb">
            <div className="feature-orb-inner">
              ITEC<span>✦</span>
            </div>
          </div>
          <div className="feature-stamp">
            LEARN
            <br />
            BY DOING
          </div>
        </div>
        <div className="feature-copy">
          <div className="eyebrow">THE ITEC APPROACH</div>
          <h2>
            Less theory.
            <br />
            <em>More doing.</em>
          </h2>
          <p>
            We believe skills grow when you put them into practice. Learn
            concepts, work on guided projects and build a portfolio that shows
            what you can do.
          </p>
          <ul>
            <li>
              <CheckCircle2 /> Practical, step-by-step training
            </li>
            <li>
              <CheckCircle2 /> Guidance from experienced mentors
            </li>
            <li>
              <CheckCircle2 /> Projects that build confidence
            </li>
          </ul>
          <Link className="btn light" to="/about">
            Know our approach <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section final-cta">
        <div className="eyebrow blue-eyebrow">YOUR NEXT CHAPTER</div>
        <h2>
          Ready to make your
          <br />
          <em>next move?</em>
        </h2>
        <p>
          Tell us what you want to learn. We'll help you find a course to get
          started.
        </p>
        <Link className="btn primary" to="/contact">
          Talk to our team <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
