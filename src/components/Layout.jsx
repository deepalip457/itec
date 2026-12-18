import React, { useState } from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import { Menu, X, ArrowUpRight, GraduationCap } from "lucide-react";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Courses", "/courses"],
  ["Contact", "/contact"],
];
export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topline">
        Admissions open · Learn practical digital skills with ITEC{" "}
        <span>
          Explore courses <ArrowUpRight size={13} />
        </span>
      </div>
      <header className="header">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <GraduationCap size={25} />
          </span>
          <span>
            <b>INDO TECH</b>
            <small>EDU CENTRE</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav open" : "nav"}>
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setOpen(false)}
            >
              {name}
            </NavLink>
          ))}
          <Link
            className="nav-cta"
            to="/contact"
            onClick={() => setOpen(false)}
          >
            Enquire now <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand footer-brand">
              <span className="brand-mark">
                <GraduationCap size={24} />
              </span>
              <span>
                <b>INDO TECH</b>
                <small>EDU CENTRE</small>
              </span>
            </Link>
            <p>
              Learn practical skills. Build real confidence. Prepare for what
              comes next.
            </p>
          </div>
          <div>
            <b>Explore</b>
            <Link to="/about">About ITEC</Link>
            <Link to="/courses">Our courses</Link>
            <Link to="/contact">Contact us</Link>
          </div>
          <div>
            <b>Get in touch</b>
            <span>D-179 Shankar Nagar, Pal Road, Jodhpur, Rajasthan, India</span>
            <a href="tel:+919116091147">+91 91160 91147</a>
            <a href="mailto:iteceducationjodhpur@gmail.com">iteceducationjodhpur@gmail.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} INDO TECH EDU CENTRE. All rights
            reserved.
          </span>
          <span>Learn. Build. Succeed.</span>
        </div>
      </footer>
    </>
  );
}
