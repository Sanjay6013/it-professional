import './App.css'

const skills = {
  'Cloud & DevOps': ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
  'Programming': ['Python', 'JavaScript', 'TypeScript', 'Go', 'Bash', 'SQL'],
  'Databases': ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB'],
  'Tools & Monitoring': ['Git', 'Linux', 'Nginx', 'Grafana', 'Prometheus', 'Jira'],
}

const experiences = [
  {
    role: 'Senior DevOps Engineer',
    company: 'TechNova Solutions',
    date: '2022 — Present',
    points: [
      'Architected multi-region AWS infrastructure serving 2M+ daily users',
      'Reduced deployment time by 70% through automated CI/CD pipelines',
      'Led migration of 50+ microservices to Kubernetes with zero downtime',
    ],
  },
  {
    role: 'Cloud Engineer',
    company: 'DataStream Inc.',
    date: '2019 — 2022',
    points: [
      'Designed and maintained Azure-based data pipeline processing 10TB/day',
      'Implemented Infrastructure as Code using Terraform across 200+ resources',
      'Achieved 99.99% uptime for mission-critical applications',
    ],
  },
  {
    role: 'Systems Administrator',
    company: 'NetBridge Corp.',
    date: '2017 — 2019',
    points: [
      'Managed 150+ Linux servers across development and production environments',
      'Automated routine tasks with Python and Bash scripts, saving 20 hrs/week',
      'Implemented monitoring and alerting with Prometheus and Grafana',
    ],
  },
]

const certifications = [
  { name: 'AWS Solutions Architect — Professional', org: 'Amazon Web Services', icon: '\u26A1' },
  { name: 'Certified Kubernetes Administrator', org: 'CNCF', icon: '\uD83D\uDE80' },
  { name: 'Azure DevOps Engineer Expert', org: 'Microsoft', icon: '\u2601\uFE0F' },
  { name: 'HashiCorp Terraform Associate', org: 'HashiCorp', icon: '\uD83C\uDFD7\uFE0F' },
]

function App() {
  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="avatar">AM</div>
          <h1>Alex Morgan</h1>
          <p className="tagline">Senior DevOps Engineer & Cloud Architect</p>
          <div className="header-links">
            <a href="mailto:alex.morgan@email.com">Email</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="/resume.pdf">Resume</a>
          </div>
        </div>
      </header>

      {/* About */}
      <section className="section">
        <h2 className="section-title"><span className="icon">{"\u{1F464}"}</span> About</h2>
        <div className="about-card">
          <p>
            Passionate IT professional with 8+ years of experience in cloud infrastructure,
            DevOps practices, and systems engineering. I specialize in building scalable,
            resilient architectures and empowering development teams through automation.
            Currently focused on multi-cloud strategies, platform engineering, and
            observability-driven operations.
          </p>
          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">8+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects Delivered</span>
            </div>
            <div className="stat">
              <span className="stat-number">99.99%</span>
              <span className="stat-label">Uptime Record</span>
            </div>
            <div className="stat">
              <span className="stat-number">4</span>
              <span className="stat-label">Certifications</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section">
        <h2 className="section-title"><span className="icon">{"\u{1F4BB}"}</span> Technical Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-category" key={category}>
              <h3>{category}</h3>
              <div className="skill-tags">
                {items.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <h2 className="section-title"><span className="icon">{"\u{1F4BC}"}</span> Experience</h2>
        <div className="experience-list">
          {experiences.map((exp) => (
            <div className="experience-card" key={exp.role}>
              <div className="experience-header">
                <div>
                  <h3>{exp.role}</h3>
                  <span className="company">{exp.company}</span>
                </div>
                <span className="date">{exp.date}</span>
              </div>
              <ul>
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <h2 className="section-title"><span className="icon">{"\u{1F393}"}</span> Certifications</h2>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div className="cert-card" key={cert.name}>
              <span className="cert-icon">{cert.icon}</span>
              <div className="cert-info">
                <h3>{cert.name}</h3>
                <p>{cert.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <h2 className="section-title"><span className="icon">{"\u{1F4E7}"}</span> Contact</h2>
        <div className="contact-grid">
          <div className="contact-card">
            <span className="icon">{"\u{1F4E7}"}</span>
            <h3>Email</h3>
            <p>alex.morgan@email.com</p>
          </div>
          <div className="contact-card">
            <span className="icon">{"\u{1F4CD}"}</span>
            <h3>Location</h3>
            <p>San Francisco, CA</p>
          </div>
          <div className="contact-card">
            <span className="icon">{"\u{1F310}"}</span>
            <h3>Website</h3>
            <p>alexmorgan.dev</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Alex Morgan. Built with React + Vite.</p>
      </footer>
    </>
  )
}

export default App
