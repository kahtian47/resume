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
          <h1>Leong Kah Tian</h1>
          <p>
            Final-year Data Science student with experience in machine learning, NLP, 
            and data analysis. Seeking a Data Science internship to apply my analytical 
            and technical skills in transforming data into actionable insights and 
            supporting data-driven business strategies.
          </p>
          <p className="internship-badge">
            🗓️  Internship Period: 15 Jun 2026 – 29 Nov 2026
          </p>
        </div>
        <div className="hero-image">
<img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Leong Kah Tian" className="avatar" />               </div>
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
      <h3>Machine Learning & Artificial Intelligence </h3>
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
      <section id="projects" className="section projects-section">
        <h2 className="section-title"> Projects</h2>
        <div className="card-grid">
          <div className="card project-card">
            <h3>AI Interview Assessment System</h3>
            <p className="card-subtitle">(Final Year Project)</p>
            <p>
              <li>Engineered an automated evaluation platform utilizing Whisper large-v2 for accurate speech-to-text transcription.</li>
              <li>Implemented a multimodal emotion extraction pipeline using BERT and DistilRoBERTa, optimizing accuracy with a weighted fusion strategy (65% Transformer, 35% lexical).</li>
              <li>Designed an ATS-style Keyword Hit-Rate algorithm to compute candidate suitability scores deterministically.</li>
              <li>Drafted a commercial rollout proposal targeting Randstad Malaysia, projecting a 70% reduction in screening cycles.</li>
            </p>
            <div className="tags">
              <span>Python</span><span>NLP</span><span>ML</span><span>Speech-to-Text</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Hybrid Recommender System</h3>
            <p>
              <li>Developed a hybrid recommendation engine combining content-based filtering with SVD (Singular Value Decomposition) collaborative filtering to deliver personalized suggestions.</li>
              <li>Engineered the content-based component using TF-IDF vectorization and cosine similarity to recommend items based on feature similarity.</li>
              <li>Implemented SVD-based collaborative filtering to capture latent user preferences from the user-item interaction matrix.</li>
              <li>Fused both approaches with a weighted scoring strategy, balancing personalization with the ability to handle the cold-start problem.</li>
              <li>Evaluated model performance using RMSE and MAE metrics, achieving improved recommendation accuracy over single-method baselines.</li>
            </p>
            <div className="tags">
              <span>Python</span><span>scikit-learn</span><span>SVD</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Library Data Warehouse System</h3>
            <p>
              <li>Designed and implemented an operational database (OLTP) schema to manage library transactions including book inventory, member records, and borrowing history.</li>
              <li>Developed an end-to-end ETL pipeline to extract data from the operational database, transform and clean records, and load them into a structured data warehouse.</li>
              <li>Built a dimensional data warehouse using star schema design with fact tables for borrowings and dimension tables for books, members, time, and branches.</li>
              <li>Created interactive Power BI dashboards visualizing key metrics such as borrowing trends, popular genres, member activity, and inventory turnover.</li>
              <li>Generated business insights and reports to support data-driven decision-making for library operations and resource planning.</li>
            </p>
            <div className="tags">
              <span>SQL</span><span>Power BI</span><span>ETL</span>
            </div>
          </div>

          <div className="card project-card">
            <h3>Java Job Management System</h3>
            <p>
              <li>Developed a console-based job management application in Java applying object-oriented programming principles to manage job postings, applicants, and employer records.</li>
              <li>Implemented custom sorting algorithms (Bubble Sort, Insertion Sort, Quick Sort) and search algorithms (Linear Search, Binary Search) from scratch to demonstrate algorithmic understanding.</li>
              <li>Designed a job-matching engine that ranks candidates against job requirements based on skills, qualifications, and experience using weighted scoring.</li>
              <li>Built core data structures including custom Linked Lists and Arrays for efficient data storage and retrieval without relying on Java's built-in collections.</li>
              <li>Performed time and space complexity analysis (Big O notation) to compare algorithm performance and justify implementation choices.</li>
            </p>
            <div className="tags">
              <span>Java</span><span>Algorithms</span><span>OOP</span>
            </div>
          </div>
        </div>
      </section>

      

      {/* Reference */}
      <section id="reference" className="section reference-section">
        <h2 className="section-title"> References</h2>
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