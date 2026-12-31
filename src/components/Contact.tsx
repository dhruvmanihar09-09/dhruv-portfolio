
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <footer className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Get in Touch</h3>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href="mailto:dhruvmanihar3@email.com"
                data-cursor="disable"
              >
                dhruvmanihar3@email.com
              </a>
            </p>

            <h4>Phone</h4>
            <p>
              <a href="tel:+916377854039" data-cursor="disable">
                +91 6377854039
              </a>
            </p>
          </div>

          <div className="contact-box">
            <h4>Find Me Online</h4>

            <a
              href="https://github.com/dhruvmanihar09-09"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>

            <a
              href="https://www.linkedin.com/in/dhruv-manihar-996053422/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>

            <a
              href="https://www.instagram.com/404.dhruv/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>

          <div className="contact-box">
            <h2>
              Designed & Developed
              <br />
              by <span>Dhruv Manihar</span>
            </h2>

            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
