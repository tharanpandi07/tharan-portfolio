
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Instagram,
  Send,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
     {
    name: formData.name,
    email: formData.email,
    title: formData.subject,
    message: formData.message,
     },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
);

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      console.error("Email Error:", err);
      setError("Message failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      url: "https://github.com/tharan-ai",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      url: "https://linkedin.com/in/tharan04",
    },
    {
      icon: Instagram,
      name: "Instagram",
      url: "https://instagram.com/",
    },
  ];

  return (
    <section className="contact-section" id="contact">

      <div className="contact-bg-text">CONTACT</div>

      <div className="contact-container">

        <div className="contact-header">
          <span className="contact-label">
            <span></span>
            LET'S CONNECT
          </span>

          <h2>
            HAVE A PROJECT?
            <br />
            <span>LET'S TALK.</span>
          </h2>

          <p>
            Have an idea, opportunity or just want to say hello?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            <span className="contact-small-title">
              GET IN TOUCH
            </span>

            <h3>
              Let's create
              <br />
              something <span>great.</span>
            </h3>

            <p className="contact-info-description">
              I'm always open to discussing new projects,
              creative ideas and opportunities to be part
              of your vision.
            </p>

            <div className="contact-details">

              <a
                href="mailto:tharanpandi07@gmail.com"
                className="contact-detail-item"
              >
                <div className="contact-detail-icon">
                  <Mail />
                </div>

                <div>
                  <span>EMAIL ME</span>
                  <h4>tharanpandi07@gmail.com</h4>
                </div>

                <ArrowUpRight className="contact-detail-arrow" />
              </a>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin />
                </div>

                <div>
                  <span>LOCATION</span>
                  <h4>Chennai, Tamil Nadu, India</h4>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Phone />
                </div>

                <div>
                  <span>PHONE</span>
                  <h4>+91 7904693185</h4>
                </div>
              </div>

            </div>

            <div className="contact-social-area">
              <span>FOLLOW MY JOURNEY</span>

              <div className="contact-socials">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          <div className="contact-form-wrapper">

            <div className="contact-form-top">
              <div>
                <span>01 / SAY HELLO</span>
                <h3>Send a Message</h3>
              </div>

              <Send size={25} />
            </div>

            {submitted ? (

              <div className="contact-success">
                <CheckCircle size={50} />
                <h3>Thank You!</h3>
                <p>
                  Your message has been sent successfully.
                </p>

                <button onClick={() => setSubmitted(false)}>
                  SEND ANOTHER MESSAGE
                </button>
              </div>

            ) : (

              <form onSubmit={handleSubmit}>

                <div className="contact-input-group">
                  <label htmlFor="contact-name">YOUR NAME</label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">SUBJECT</label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-message">MESSAGE</label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your idea..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && (
                  <p role="alert" style={{ color: "#ff5555" }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={loading}
                >
                  {loading ? "SENDING..." : "SEND MESSAGE"}
                  <Send size={17} />
                </button>

              </form>

            )}

          </div>

        </div>

        <div className="contact-footer">
          <span>PORTFOLIO © 2026 THARAN</span>
          <span>DESIGN. DEVELOP. CREATE.</span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
