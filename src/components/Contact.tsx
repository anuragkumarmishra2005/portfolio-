import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Reach Out</h4>
            <p>
              <a href="mailto:anuragkumarmishra414@gmail.com" data-cursor="disable">
                anuragkumarmishra414@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+917827349893" data-cursor="disable">
                +91 78273 49893
              </a>
            </p>
            <p>New Delhi, India</p>

            <h4>Education</h4>
            <p>
              Bachelor of Computer Applications (BCA)
              <br />
              KR Mangalam University · Gurugram, Haryana
            </p>

            <h4>Profiles</h4>
            <p>
              <a
                href="https://leetcode.com/anuragkumarmishra2005"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LeetCode — Competitive Programming
              </a>
            </p>
            <p>
              <a
                href="https://www.geeksforgeeks.org/user/anuragkumarmishra414"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                GeeksforGeeks — DSA Practice
              </a>
            </p>
          </div>

          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/anuragkumarmishra2005"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/anurag-kumar-mishra-8b47b63a6"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/anuragkumarmishra2005"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
            <a
              href="https://www.geeksforgeeks.org/user/anuragkumarmishra414"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GeeksforGeeks <MdArrowOutward />
            </a>
          </div>

          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by{" "}
              <span>Anurag Kumar Mishra</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
