
import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-container">

        <div className="landing-intro">
          <h2>Hello, I'm</h2>
          <h1>
            DHRUV
            <br />
            <span>MANIHAR.</span>
          </h1>
        </div>

        <div className="landing-info">
          <h3>BUILDING WITH</h3>
          <h2>TECHNOLOGY</h2>
          <h2 className="landing-info-highlight">
            &amp; INTELLIGENCE.
          </h2>
          <p>
            Exploring AI, developing software,
            and bringing ideas to life.
          </p>
        </div>

      </div>

      {children}
    </section>
  );
};

export default Landing;
