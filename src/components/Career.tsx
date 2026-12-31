import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&</span>
          <br /> education
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology</h4>
                <h5>KPGU</h5>
              </div>
              <h3>2025 – 2029</h3>
            </div>
            <p>
              Pursuing Computer Science Engineering at Drs. Kiran &
              Pallavi Patel Global University.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Exploring Technology</h4>
                <h5>Personal Learning</h5>
              </div>
              <h3>ONGOING</h3>
            </div>
            <p>
              Developing projects and exploring software development,
              artificial intelligence and emerging technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;