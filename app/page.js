'use client';
import FloatingMenu from '../components/FloatingMenu';

export default function Page() {
  return (
    <>
      <FloatingMenu />
      <div className="container">
        {/* Header Section */}
        <header className="resume-header">
          <div className="header-content">
            <div className="profile-section">
              <div className="avatar">
                <i className="fa fa-user-circle"></i>
              </div>
              <div className="profile-info">
                <h1 className="name">Hooman Joodaki</h1>
                <h2 className="title">DevOps Engineer</h2>
                <div className="badges">
                  <span className="badge">Kubernetes</span>
                  <span className="badge">AWS</span>
                  <span className="badge">CI/CD</span>
                </div>
              </div>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <i className="fa fa-map-marker-alt"></i>
                <span>Hakimieh, Tehran, Iran</span>
              </div>
              <div className="contact-item">
                <i className="fa fa-linkedin"></i>
                <a href="https://linkedin.com/in/hooman-joodaki/" target="_blank" rel="noreferrer">linkedin.com/in/hooman-joodaki/</a>
              </div>
              <div className="contact-item">
                <i className="fa fa-globe"></i>
                <span>Website: ##############</span>
              </div>
            </div>
          </div>
        </header>

        {/* Professional Summary */}
        <section id="summary" className="resume-section">
          <div className="section-header">
            <i className="fa fa-user-tie section-icon"></i>
            <h3 className="section-title">Professional Summary</h3>
          </div>
          <p className="summary-text">
            Motivated DevOps Engineer with a passion for designing efficient, reliable services and automating repetitive tasks.
            Committed to continuous learning and improvement, consistently optimizing processes and embracing best practices
            to achieve excellence in every project. Experienced in Kubernetes, OpenStack, CI/CD pipelines, and infrastructure automation.
          </p>
        </section>

        {/* Professional Experience */}
        <section id="experience" className="resume-section">
          <div className="section-header">
            <i className="fa fa-briefcase section-icon"></i>
            <h3 className="section-title">Professional Experience</h3>
          </div>
          <div className="experience-item">
            <div className="job-header">
              <div className="job-info">
                <h4 className="job-title">DevOps Engineer</h4>
                <span className="company">Simorgh (Iran Insurance)</span>
              </div>
              <span className="duration">Current</span>
            </div>
            <div className="achievements-grid">
              <div className="achievement-card">
                <i className="fa fa-rocket"></i>
                <span>Provisioned Kubernetes clusters using RKE for production-grade container orchestration</span>
              </div>
              <div className="achievement-card">
                <i className="fa fa-cloud"></i>
                <span>Deployed multi-node OpenStack environment using Kolla-Ansible</span>
              </div>
              <div className="achievement-card">
                <i className="fa fa-robot"></i>
                <span>Automated server configuration and backups using Ansible playbooks</span>
              </div>
              <div className="achievement-card">
                <i className="fa fa-code-branch"></i>
                <span>Implemented CI/CD pipelines for React, Next.js, Node.js, Spring Boot, .NET Core</span>
              </div>
              <div className="achievement-card">
                <i className="fa fa-ship"></i>
                <span>Used ArgoCD for automated GitOps-based deployments to Kubernetes</span>
              </div>
              <div className="achievement-card">
                <i className="fa fa-shield-alt"></i>
                <span>Integrated automated security checks and vulnerability scans</span>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="resume-section">
          <div className="section-header">
            <i className="fa fa-cogs section-icon"></i>
            <h3 className="section-title">Technical Skills</h3>
          </div>
          <div className="skills-grid">
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-server"></i>
                <h4>Infrastructure & Cloud</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">OpenStack</span>
                <span className="skill-tag">Kubernetes</span>
                <span className="skill-tag">Helm</span>
                <span className="skill-tag">Terraform</span>
                <span className="skill-tag">Ansible</span>
                <span className="skill-tag">Docker</span>
              </div>
            </div>
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-code-branch"></i>
                <h4>CI/CD & DevOps</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">GitLab CI/CD</span>
                <span className="skill-tag">ArgoCD</span>
                <span className="skill-tag">GitOps</span>
                <span className="skill-tag">Jenkins</span>
                <span className="skill-tag">Automated Deployments</span>
              </div>
            </div>
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-chart-line"></i>
                <h4>Observability</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Prometheus</span>
                <span className="skill-tag">Grafana</span>
                <span className="skill-tag">Zabbix</span>
                <span className="skill-tag">ELK Stack</span>
                <span className="skill-tag">Loki</span>
                <span className="skill-tag">Tempo</span>
                <span className="skill-tag">Mimir</span>
              </div>
            </div>
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-network-wired"></i>
                <h4>Networking & Security</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Nginx</span>
                <span className="skill-tag">HAProxy</span>
                <span className="skill-tag">SSL Certificates</span>
                <span className="skill-tag">Firewall</span>
                <span className="skill-tag">VPN</span>
              </div>
            </div>
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-database"></i>
                <h4>Databases & Services</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Kafka</span>
                <span className="skill-tag">Redis</span>
                <span className="skill-tag">Keycloak</span>
                <span className="skill-tag">Jira</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">Postgresql</span>
                <span className="skill-tag">Oracle WebLogic</span>
              </div>
            </div>
            <div className="skill-category">
              <div className="skill-header">
                <i className="fa fa-code"></i>
                <h4>Programming & Scripting</h4>
              </div>
              <div className="skill-tags">
                <span className="skill-tag">Bash</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Java</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <div className="two-column-section">
          <section id="education" className="resume-section">
            <div className="section-header">
              <i className="fa fa-graduation-cap section-icon"></i>
              <h3 className="section-title">Education</h3>
            </div>
            <div className="education-item">
              <h4>Bachelor in Computer Networks Engineering</h4>
              <p className="institution">Shamsipour Technical and Vocational University</p>
            </div>
            <div className="education-item">
              <h4>Associate in Information Technology</h4>
              <p className="institution">Shamsipour Technical and Vocational University</p>
            </div>
          </section>
          <section id="certifications" className="resume-section">
            <div className="section-header">
              <i className="fa fa-certificate section-icon"></i>
              <h3 className="section-title">Certifications</h3>
            </div>
            <div className="certifications-grid">
              <span className="cert-tag">Professional DevOps Engineer</span>
              <span className="cert-tag">Kubernetes (KodeKloud)</span>
              <span className="cert-tag">Ansible (KodeKloud)</span>
              <span className="cert-tag">LPIC2</span>
              <span className="cert-tag">Python Programming</span>
            </div>
          </section>
        </div>

        {/* Languages */}
        <section id="languages" className="resume-section">
          <div className="section-header">
            <i className="fa fa-language section-icon"></i>
            <h3 className="section-title">Languages</h3>
          </div>
          <div className="language-item">
            <span className="language">English</span>
            <div className="proficiency-bar">
              <div className="proficiency-fill" style={{ width: '90%' }}></div>
            </div>
            <span className="proficiency-text">Professional proficiency</span>
          </div>
        </section>
      </div>
    </>
  );
}
