import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Lightbulb,
  Users,
  CheckCircle2,
} from "lucide-react";
import Reveal from "../components/Reveal";

export default function About() {
  return;
  <>
    <section className="page-hero">
      <div className="eyebrow blue-eyebrow">ABOUT INDO TECH EDU CENTRE</div>
      <h1>
        Education for a<br />
        <em>digital tomorrow.</em>
      </h1>
      <p>
        We help learners develop practical skills, confidence and a mindset for
        continuous growth.
      </p>
    </section>
    <section className="section about-layout">
      <Reveal>
        <div className="about-blue-card">
          <span className="about-mark">
            ITEC<span>✦</span>
          </span>
          <h2>
            Learn with purpose.
            <br />
            Grow with confidence.
          </h2>
          <p>
            Technology is changing the way we live and work. We make learning
            approachable, practical and connected to real-world needs.
          </p>
        </div>
      </Reveal>
      <div className="about-text">
        <div className="eyebrow blue-eyebrow">WHO WE ARE</div>
        <h2>
          Skills are the
          <br />
          <em>new opportunity.</em>
        </h2>
        <p>
          INDO TECH EDU CENTRE is focused on helping students and aspiring
          professionals learn in-demand digital and business skills. Our
          approach combines clear explanations with practical exercises so
          learners can turn knowledge into ability.
        </p>
        <p>
          Whether you're starting from zero or upgrading your skills, we're here
          to help you take the next step.
        </p>
        <Link className="text-link blue-link" to="/courses">
          Explore learning paths
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
    <section className="values-section">
      <div className="section">
        <div className="eyebrow">WHAT GUIDES US</div>
        <h2>
          Learning with
          <br />
          <em>real purpose.</em>
        </h2>
        <div className="values-grid">
          {[
            [
              Target,
              "Practical focus",
              "Learn concepts through exercises, assignments and projects.",
            ],
            [
              Lightbulb,
              "Curiosity first",
              "Ask questions, explore ideas and keep improving.",
            ],
            [
              Users,
              "Learner support",
              "Get guidance as you build your skills and confidence.",
            ],
          ].map(([Icon, title, desc]) => (
            <Reveal key={title}>
              <div className="value-card">
                <Icon size={27} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    <section className="section final-cta">
      <div className="eyebrow blue-eyebrow">START LEARNING</div>
      <h2>
        Your future is
        <br />
        <em>worth investing in.</em>
      </h2>
      <Link className="btn primary" to="/contact">
        Connect with ITEC <ArrowRight size={18} />
      </Link>
    </section>
  </>;
}
