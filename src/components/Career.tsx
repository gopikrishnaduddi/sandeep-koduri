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
                <h4>Backend Developer</h4>
                <h5>TechNova Solutions Pvt. Ltd., Hyderabad</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developing and maintaining scalable RESTful APIs using Node.js and
              Express.js for high-traffic web applications. Deploying and managing
              backend services on AWS EC2 and S3, implementing JWT-based
              authentication, and optimizing MySQL/MongoDB database schemas for
              performance and data integrity.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Backend Developer</h4>
                <h5>Independent Consultant</h5>
              </div>
              <h3>2022 – 2024</h3>
            </div>
            <p>
              Architected and delivered backend systems for small-business web
              applications covering user management, authentication, and data
              operations. Developed CRUD-based web services with Node.js, MySQL,
              and MongoDB, and configured CI/CD pipelines on AWS for automated
              builds and deployments.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Self-Learning – Backend &amp; Cloud Development</h4>
                <h5>Independent Study</h5>
              </div>
              <h3>2018 – 2021</h3>
            </div>
            <p>
              Acquired hands-on expertise in backend development using Node.js
              and Express.js through structured self-study and personal projects.
              Gained practical experience with AWS cloud services (EC2, S3, RDS,
              IAM) and practiced API design, database modeling, and Linux
              deployment workflows.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Operations Supervisor / Executive</h4>
                <h5>4G Identity Solutions &amp; Jio Money</h5>
              </div>
              <h3>2010 – 2017</h3>
            </div>
            <p>
              Managed day-to-day team operations across multiple locations for
              4G Identity Solutions. Later supported digital payment onboarding
              initiatives and provided customer assistance to drive adoption of
              mobile payment solutions at Jio Money.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
