import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#reference">Reference</a></li>
        </ul>
      </nav>

      {/* Hero / About Me */}
      <section id="about" className="hero">
        <div className="hero-content">
          <h1>I'm Leong Kah Tian</h1>
          <p>
            Final-year Data Science student with experience in machine learning, NLP, 
            and data analysis. Seeking a Data Science internship to apply my analytical 
            and technical skills in transforming data into actionable insights and 
            supporting data-driven business strategies.
          </p>
          <p className="internship-badge">
            🗓️    Internship Period: 15 Jun 2026 – 29 Nov 2026
          </p>
        </div>
        <div className="hero-image">
         <img src="/photo_6224294690610593219_y.jpg" alt="Leong Kah Tian" className="avatar" />
        </div>
      </section>

      {/* Contact - moved up */}
      <section id="contact" className="section contact-section">
  <h2 className="section-title"> Contact</h2>
  <div className="contact-info card">
    <p>📱 017-5536731</p>
    <p>📧 kahtianl@gmail.com</p>
    <p>🎓 leongkt-wp22@student.tarc.edu.my</p>
    <div className="contact-break"></div>
    <p>
      🔗 <a href="https://www.linkedin.com/in/kah-tian4747/" target="_blank" rel="noreferrer">
        LinkedIn
      </a>
    </p>
    <p>
      💻 <a href="https://github.com/kahtian" target="_blank" rel="noreferrer">
        GitHub
      </a>
    </p>
  </div>
</section>

      {/* Education */}
      <section id="education" className="section education-section">
        <h2 className="section-title"> Education</h2>
        <div className="card-grid">
          <div className="card">
            <h3>Bachelor's in Data Science (Honours)</h3>
            <p className="card-subtitle">
              Tunku Abdul Rahman University of Management and Technology (TARUMT)
            </p>
            <p><strong>CGPA: 3.9343 / 4.00</strong></p>
          </div>
        </div>
      </section>

      {/* Experience */}
<section id="experience" className="section experience-section">
  <h2 className="section-title"> Work Experience</h2>
  <div className="timeline">
    <div className="timeline-item card">
      <h3>Part-Time Sales Assistant</h3>
      <p className="card-subtitle">2018 – Present</p>
      <p>
        Promoted mobile devices and handled customer inquiries, developing 
        strong communication and customer service skills.
      </p>
    </div>
    <div className="timeline-item card">
      <h3>Part-Time Tuition Tutor</h3>
      <p className="card-subtitle">2017 – 2018</p>
      <p>
        Taught basic Chinese and supported early childhood learning, 
        building patience and teaching skills.
      </p>
    </div>
  </div>
</section>

      {/* Skills */}
      {/* Skills */}
<section id="skills" className="section skills-section">
  <h2 className="section-title"> Technical Skills</h2>
  <div className="card-grid">
    <div className="card project-card">
      <h3>Programming Languages</h3>
      <p>Languages use to build software and analyze data.</p>
      <div className="tags">
        <span>Python</span>
        <span>Java</span>
        <span>C++</span>
      </div>
    </div>

    <div className="card project-card">
      <h3>Machine Learning & AI</h3>
      <p>Libraries and techniques for building intelligent systems.</p>
      <div className="tags">
        <span>scikit-learn</span>
        <span>pyplutchik</span>
        <span>Deep Learning</span>
        <span>NLP</span>
      </div>
    </div>

    <div className="card project-card">
      <h3>Data Engineering</h3>
      <p>Tools for processing and managing large-scale data.</p>
      <div className="tags">
        <span>SQL</span>
        <span>NoSQL</span>
        <span>ETL</span>
        <span>Apache Spark</span>
        <span>Apache Kafka</span>
      </div>
    </div>

    <div className="card project-card">
      <h3>Tools & Web</h3>
      <p>Development tools and web technologies I work with.</p>
      <div className="tags">
        <span>Git</span>
        <span>Jupyter Notebook</span>
        <span>Power BI</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </div>
  </div>
</section>

      {/* Projects */}
      <section id="projects" className="section skills-section">
        <h2 className="section-title"> Projects</h2>
        <div className="card-grid">
          <div className="card project-card">
            <h3>AI Interview Assessment System</h3>
            <p className="card-subtitle">(Final Year Project)</p>
            <p>
              Built a system using speech-to-text, NLP, and ML models to evaluate 
              candidate interview responses automatically.
            </p>
            <div className="tags">
              <span>Python</span><span>NLP</span><span>ML</span><span>Speech-to-Text</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Hybrid Recommender System</h3>
            <p>
              Developed a recommendation engine combining content-based filtering 
              with SVD collaborative filtering for personalized suggestions.
            </p>
            <div className="tags">
              <span>Python</span><span>scikit-learn</span><span>SVD</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Library Data Warehouse System</h3>
            <p>
              Designed an operational database and built interactive Power BI 
              dashboards for library data analysis and reporting.
            </p>
            <div className="tags">
              <span>SQL</span><span>Power BI</span><span>ETL</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Java Job Management System</h3>
            <p>
              Implemented custom sorting and search algorithms with job-matching 
              functionality to demonstrate data structures and algorithms.
            </p>
            <div className="tags">
              <span>Java</span><span>Algorithms</span><span>OOP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reference */}
      <section id="reference" className="section reference-section">
        <h2 className="section-title">👥 References</h2>
        <div className="card-grid">
          <div className="card">
            <h3>Prof. Dr Lim Tong Ming</h3>
            <p className="card-subtitle">Academic Supervisor | TARUMT</p>
            <p>📱 018-7762865</p>
            <p>📧 limtm@tarc.edu.my</p>
          </div>
          <div className="card">
            <h3>Mr. Leslie Bateman Terrence</h3>
            <p className="card-subtitle">Director | Hitz Communication Sdn Bhd</p>
            <p>📱 012-5017063</p>
            <p>📧 lesliebatemanterence86@gmail.com</p>
          </div>
        </div>
      </section>


    </div>
  )
}

export default App