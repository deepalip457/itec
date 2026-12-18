import React, { useState } from "react";
import { ArrowRight, MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
const WHATSAPP_NUMBER = "+91 9116091147";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello INDO TECH EDU CENTRE!%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0ACourse: ${encodeURIComponent(form.course)}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };
  return (
    <>
      <section className="page-hero">
        <div className="eyebrow blue-eyebrow">LET'S TALK ABOUT YOUR FUTURE</div>
        <h1>
          One conversation.
          <br />
          <em>One step forward.</em>
        </h1>
        <p>
          Have a question about a course? Send us a message and our team can
          help you get started.
        </p>
      </section>
      <section className="section contact-layout">
        <div className="contact-info">
          <div className="eyebrow blue-eyebrow">GET IN TOUCH</div>
          <h2>
            We're here
            <br />
            to
            <em>help.</em>
          </h2>
          <p>
            Tell us what you'd like to learn and we'll help you explore the
            right path.
          </p>
          <div className="contact-item">
            <span>
              <MapPin />
            </span>
            <div>
              <b>Visit us</b>
              <small>
                D-179 Shankar Nagar,Pal Road,Jodhpur, Rajasthan, India
              </small>
            </div>
          </div>
          <div className="contact-item">
            <span>
              <Phone />
            </span>
            <div>
              <b>Call us</b>
              <small>+91 9116091147</small>
            </div>
          </div>
          <div className="contact-item">
            <span>
              <Mail />
            </span>
            <div>
              <b>Email us</b>
              <small>iteceducationjodhpur@gmail.com</small>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h3>Send an enquiry</h3>
          <p>Fill in your details and continue to WhatsApp.</p>
          <label>
            Your name
            <input
              required
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Enter your full name"
            />
          </label>
          <label>
            Phone number
            <input
              required
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="Your contact number"
              type="tel"
            />
          </label>
          <label>
            Course you're interested in
            <select
              required
              name="course"
              value={form.course}
              onChange={update}
            >
              <option value="">Select a course</option>
              <option>Full Stack Web Development</option>
              <option>Data Analytics with Power BI</option>
              <option>Python Programming</option>
              <option>Digital Marketing</option>
              <option>Graphic Designing</option>
              <option>Tally Prime with GST</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              placeholder="What would you like to know?"
              rows="4"
            />
          </label>
          <button className="btn primary submit-btn" type="submit">
            Continue to WhatsApp <ArrowRight size={18} />
          </button>
          {sent && (
            <div className="success-note">
              <CheckCircle2 size={17} /> WhatsApp opened in a new tab. Send the
              message to complete your enquiry.
            </div>
          )}
        </form>
      </section>
    </>
  );
}
