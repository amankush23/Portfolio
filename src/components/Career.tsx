import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science (AIML and IoT)</h4>
                <h5>GLA University, Mathura (Uttar Pradesh), India</h5>
              </div>
              <h3>Jun 2027 (Expected)</h3>
            </div>
            <p>
              Current CPI: 8.54/10. Focused on AI, ML, Software Development, and core Computer
              Science subjects including DSA, Operating Systems, DBMS, and
              Computer Networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary, Science (PCM)</h4>
                <h5>M.A.B. Inter College, Agra, Uttar Pradesh</h5>
              </div>
              <h3>May 2023</h3>
            </div>
            <p>
              Completed higher secondary education with 84.8%, strengthening
              analytical and mathematical foundation for engineering studies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Certification - JOVAC Program</h4>
                <h5>GLA University in collaboration with Coding Blocks</h5>
              </div>
              <h3>Certified</h3>
            </div>
            <p>
              Completed training on foundational and advanced ML algorithms
              with hands-on projects in regression, classification, clustering,
              and NLP, including model building, preprocessing, evaluation, and
              deployment practices. 
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
