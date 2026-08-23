import { useRef } from 'react';
import { FaAward, FaCertificate, FaUniversity, FaFingerprint, FaExternalLinkAlt, FaCheckCircle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Certifications = () => {
  const scrollRef = useRef(null);

  // Dynamic Scroll Logic
  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = current.clientWidth / 2;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const certifications = [
    {
      title: "Java Certification",
      issuer: "HackerRank",
      date: "22 Jul 2026",
      credentialId: "CFE7BCDOA719",
      link: "\java_basic certificate_HackerRank.pdf",
      skills: ["Java","OOPs Concepts","Core Java","Basic Programming"],
      icon: <FaUniversity />
    },
     {
      title: "AI for Beginners",
      issuer: "HP Life & HP Foundation",
      date: "17 Jul 2026",
      credentialId: "65d0f9fc-bc86-4ecb-9245-a3847ca2f580",
      link: "\HP_AI_Fondations_certificate.pdf",
      skills: ["AI","Machine Learning","Deep Learning","Neural Networks", "AI Ethics"],
      icon: <FaUniversity />
    },
    {
      title: "CSS Certification",
      issuer: "HackerRank",
      date: "16 Jul 2026",
      credentialId: "771CE7971960",
      link: "\css_certificate_HackerRank.pdf",
      skills: ["CSS","Front-end Development"],
      icon: <FaUniversity />
    },

    {
      title: "Introduction to Prompt Engineering",
      issuer: "Simplilearn Skillup",
      date: "10 Jun 2026",
      credentialId: "10332544",
      link: "\Prompt_Engineering_Certification.pdf",
      skills: ["Prompt Engineering","Generative AI","Large Language Models (LLMs)", "Prompt Design Principles"],
      icon: <FaUniversity />
    },
    {
      title: "AI Fundamentals:Foundations for Understanding AI",
      issuer: "IBM SkillsBuild",
      date: "03 Jun 2026",
      credentialId: "Course Code-10000162",
      link: "\AIFundamentalsFoundationsforUnderstandingAI_Badge.pdf",
      skills: ["AI","Machine Learning","Deep Learning","Neural Networks", "AI Ethics"],
      icon: <FaUniversity />
    },
    {
      title: "SEBI Investor Awareness Certification",
      issuer: "SEBI &NISM",
      date: "31 May 2026",
      credentialId: "NISM20260000412279-001",
      link: "\SEBI_Certification.pdf",
      skills: ["InvestmentAwareness","FinancialLiteracy","CapitalMarkets","SecuritiesMarkets"],
      icon: <FaUniversity />
    },
    {
      title: "Geodata Processing using Python and Machine Learning",
      issuer: "IIRS(ISRO)",
      date: "08 May 2026",
      credentialId: "bc47ce669826bddc52e38c7949fd5d30",
      link: "\IIRs(ISRO).pdf",
      skills: ["Python", "ML","AI","Geospatial Data Analysis"],
      icon: <FaUniversity />
    },

    {
      title: "AWS Academy Graduate-ML for NLP",
      issuer: "AWS (Credly)",
      date: "21 Dec 2025",
      credentialId: "Credly Badge",
      link: "https://www.credly.com/go/pp97B3gX",
      skills: ["ML", "NLP","AWS Cloud"],
      icon: <FaUniversity />
    },
    {
      title: "AWS Academy Graduate- ML Foundations",
      issuer: "AWS (Credly)",
      date: "21 Dec 2025",
      credentialId: "Credly Badge",
      link: "https://www.credly.com/badges/e8f02a38-f4b5-4e9d-b865-cbf214133ebd",
      skills: ["AI", "ML","NLP"],
      icon: <FaUniversity />
    },
    {
      title: "AWS Academy Graduate- GEN AI Foundations",
      issuer: "AWS (Credly)",
      date: "19 Dec 2025",
      credentialId: "Credly Badge",
      link: "https://www.credly.com/badges/2f3e0642-af57-4c9a-b020-9a3f46651eec",
      skills: ["AI", "ML","NLP"],
      icon: <FaUniversity />
    },
    {
      title: "Introduction to Industry 4.0 and Industrial Internet of Things",
      issuer: "NPTEL",
      date: "Nov 2025",
      credentialId: "NPTEL25CS146S962100519",
      link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs146/Course/NPTEL25CS146S96210051910690182.pdf",
      skills: ["IoT", "MicroControllers","Communication Protocols","UAV's"],
      icon: <FaUniversity />
    },

    {
      title: "Machine Learning With Python",
      issuer: "IBM (Cognitive Class )",
      date: "28 June 2025",
      credentialId: "14903313e0cb47aca637406e23dbd3b5",
      link: "https://courses.cognitiveclass.ai/certificates/14903313e0cb47aca637406e23dbd3b5",
      skills: ["Python","Types of ML","Classification","Clustering","Regression","Recommender Systems"],
      icon: <FaUniversity />
    },
    {
      title: "Machine Learning With Python",
      issuer: "IBM (Credly)",
      date: "28 June 2025",
      credentialId: "Credly Badge",
      link: "https://www.credly.com/badges/72d1efa5-bc2d-467d-9210-4bbd821f782b",
      skills: ["Python","Types of ML","Classification","Clustering","Regression","Recommender Systems"],
      icon: <FaUniversity />
    },
    {
      title: "Introduction to HTML",
      issuer: "Coursera",
      date: "30 May 2025",
      credentialId: "WVQZ2QS8F9EO",
      link: "https://coursera.org/share/120965a91f0ca294767613337752be15",
      skills: ["HTML Crash Course"],
      icon: <FaUniversity />
    },

    {
      title: "SQL and Relational Databases 101",
      issuer: "IBM Developer Skills Network (Cognitive Class)",
      date: "23 Dec 2024",
      credentialId: "6a43bf0d6fe342ef835fb69112162a98",
      link: "https://courses.cognitiveclass.ai/certificates/6a43bf0d6fe342ef835fb69112162a98",
      skills: ["SQL", "Relational Databases (RDBMS)","Data Modeling","Schema Design","Joins", "CRUD Operations"],
      icon: <FaUniversity />
    },
    {
      title: "Python 101 for Data Science",
      issuer: "IBM Developer Skills Network (Cognitive Class)",
      date: "19 Dec 2024",
      credentialId: "9a77656c36df40a2bdea748f5ecb42c0",
      link: " https://courses.cognitiveclass.ai/certificates/9a77656c36df40a2bdea748f5ecb42c0",
      skills: ["Python", "Data Analysis","Data Processing"],
      icon: <FaUniversity />
    },
    {
      title: "Python for Data Science",
      issuer: " IBM (Credly) ",
      date: "19 Dec 2024",
      credentialId: "Credly Badge",
      link: "https://www.credly.com/badges/82faf937-0bb8-4af6-8778-177b593bcf07/print",
      skills:["Python", "Data Analysis","Data Processing"],
      icon: <FaUniversity />
    },
     {
      title: "Webinar on Professional Career Counselling",
      issuer: "Elewayte",
      date: "28 Nov 2024",
      credentialId: "35432",
      link: "\Elewayate_participation.pdf",
      skills: ["Career Counselling","Future Technologies"],
      icon: <FaUniversity />
    },
     {
      title: "Technology Job Simulation",
      issuer: "Deloitte (Forage)",
      date: "18 Jul 2024",
      credentialId: "8c2DzMkg3g4Js5AWh",
      link: " https://www.theforage.com/completion-certificates/Deloitte%20Australia/YPWCiGNTkr6QxcpEu_Deloitte%20Australia_8c2DzMkg3g4Js5AWh_1721269823303_completion_certificate.pdf",
      skills: ["Data Analysis","Cyber Security","Forensic Technology"],
      icon: <FaUniversity />
    },
    {
      title: "Developer and Technology Job Simulation",
      issuer: "Accenture (Forage)",
      date: "15 Jul 2024",
      credentialId: "8c2DzMkg3g4Js5AWh",
      link: " https://www.theforage.com/completion-certificates/Accenture%20UK/3xnZEj9kfpoQKW885_Accenture%20UK_8c2DzMkg3g4Js5AWh_1721038394314_completion_certificate.pdf",
      skills: ["SDLC", "STLC","Code Debugging","Software Development Methodologies"],
      icon: <FaUniversity />
    },
    {
      title: "Webinar about National Building Code",
      issuer: "Construction Management Training Institute (CMTI)",
      date: "8 Mar 2024",
      credentialId: "Webinar Certificate",
      link: "\civil_engg_training.pdf",
      skills: ["Construction Technologies"],
      icon: <FaUniversity />
    },
  ];

  return (
    <>
      <style>{`
        /* Section Background */
        .achievements-section {
          background: transparent;
          padding: 80px 0;
          position: relative;
          overflow: hidden;
          transition: background 0.3s ease;
        }

        /* --- SECTION HEADING & SUBHEADING AURA GLOW --- */
        .section-header {
          margin-bottom: 60px;
          text-align: center;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 800;
          color: var(--text-primary);
          position: relative;
          display: inline-block;
          padding: 10px 20px;
          transition: all 0.5s ease;
          /* Multi-layered Aura Glow */
          text-shadow: 
            0 0 10px rgba(37, 99, 235, 0.2),
            0 0 20px rgba(37, 99, 235, 0.15),
            0 0 40px rgba(37, 99, 235, 0.1);
        }

        .achievements-section:hover .section-title {
          color: var(--accent-color);
          text-shadow: 
            0 0 15px var(--accent-color),
            0 0 30px var(--accent-color),
            0 0 60px rgba(37, 99, 235, 0.6);
          transform: translateY(-5px) scale(1.02);
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-top: 15px;
          transition: all 0.5s ease;
          opacity: 0.8;
          filter: drop-shadow(0 0 8px rgba(37, 99, 235, 0.1));
        }

        .achievements-section:hover .section-subtitle {
          color: var(--text-primary);
          opacity: 1;
          filter: drop-shadow(0 0 12px var(--accent-color));
        }

        /* Container */
        .achievements-container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 20px;
          width: 100%;
        }

        /* Carousel Wrapper */
        .achievements-slider-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* SCROLLABLE FLEX CONTAINER */
        .achievements-grid {
          display: flex;
          overflow-x: auto;
          gap: 20px;
          width: 100%;
          padding: 20px 5px;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .achievements-grid::-webkit-scrollbar { 
          display: none; 
        }

        /* --- NAVIGATION BUTTONS --- */
        .scroll-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px; height: 50px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--accent-color);
          font-size: 1.2rem;
          display: flex; justify-content: center; align-items: center;
          cursor: pointer;
          z-index: 10;
          box-shadow: 0 4px 15px var(--shadow-color);
          transition: all 0.3s ease;
        }
        .scroll-btn:hover {
          background: var(--accent-color);
          color: white;
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 0 20px var(--accent-color);
        }
        .scroll-btn.left { left: -25px; }
        .scroll-btn.right { right: -25px; }

        /* --- CARD STYLING --- */
        .cert-card {
          min-width: calc(50% - 20px);
          flex: 0 0 auto;
          position: relative;
          background: var(--bg-card);
          border-radius: 16px;
          padding: 25px;
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 20px var(--shadow-color);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column; 
          gap: 15px;
          overflow: hidden;
          z-index: 1;
          box-sizing: border-box;
        }

        .cert-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          border-radius: 16px;
          padding: 2px;
          background: linear-gradient(45deg, var(--accent-color), #06b6d4, var(--accent-color));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          -webkit-mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 0;
        }
        
        .cert-card:hover::before {
          opacity: 1;
        }

        .cert-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.25);
          border-color: var(--accent-color);
        }

        .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          z-index: 2;
        }

        .cert-icon-box {
          width: 45px; height: 45px;
          background: var(--bg-secondary);
          color: var(--accent-color);
          border-radius: 12px;
          display: flex; justify-content: center; align-items: center;
          font-size: 1.2rem;
          transition: all 0.4s ease;
        }
        .cert-card:hover .cert-icon-box {
          background: var(--accent-color);
          color: white;
          transform: rotateY(180deg);
          box-shadow: 0 0 15px var(--accent-color);
        }

        .verified-badge {
          font-size: 0.65rem;
          font-weight: 700;
          color: #059669; 
          background: #ecfdf5;
          padding: 4px 10px;
          border-radius: 20px;
          display: flex; align-items: center; gap: 4px;
          border: 1px solid #d1fae5;
          transition: all 0.3s ease;
        }

        .cert-content {
          position: relative;
          z-index: 2;
          flex: 1;
        }
        .cert-content h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
          line-height: 1.4;
          transition: all 0.3s ease;
        }

        .cert-issuer {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 12px;
          font-weight: 500;
        }

        .cert-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 15px;
        }
        .skill-tag {
          font-size: 0.7rem;
          background: var(--bg-secondary);
          color: var(--text-secondary);
          padding: 3px 8px;
          border-radius: 6px;
          font-weight: 600;
          border: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }
        .skill-tag:hover {
           background: var(--accent-color) !important;
           color: white !important;
           border-color: var(--accent-color);
           box-shadow: 0 0 12px var(--accent-color);
           transform: translateY(-2px) scale(1.05);
        }

        .cert-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px dashed var(--border-color);
          padding-top: 15px;
          margin-top: auto;
          position: relative;
          z-index: 2;
        }

        .credential-code {
          font-family: 'Courier New', Courier, monospace;
          font-size: 0.75rem;
          color: var(--text-secondary);
          display: flex; align-items: center; gap: 6px;
          font-weight: 700;
          letter-spacing: 0.5px;
          padding: 4px 8px;
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .btn-verify-icon {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--bg-secondary);
          color: var(--text-secondary);
          display: flex; justify-content: center; align-items: center;
          transition: all 0.3s ease;
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
          text-decoration: none;
        }
        .btn-verify-icon:hover {
          background: var(--accent-color);
          color: white;
          transform: rotate(45deg) scale(1.1);
          box-shadow: 0 0 15px var(--accent-color);
        }

        @media (max-width: 900px) {
          .scroll-btn { display: none; }
          .cert-card {
            min-width: 85%;
            margin-right: 15px;
          }
          .section-title { font-size: 2.2rem; }
        }
      `}</style>

      <section id="certifications" className="section achievements-section">
        <div className="achievements-container">
          <div className="section-header">
            <h2 className="section-title">Certifications</h2>
            <p className="section-subtitle">
              Verified credentials validating my technical expertise.
            </p>
          </div>

          <div className="achievements-slider-wrapper">
            <button className="scroll-btn left" onClick={() => scroll('left')}>
              <FaChevronLeft />
            </button>

            <div className="achievements-grid" ref={scrollRef}>
              {certifications.map((cert, index) => (
                <div className="cert-card" key={index}>
                  <div className="cert-header">
                    <div className="cert-icon-box">
                      {cert.icon}
                    </div>
                    <div className="verified-badge">
                      <FaCheckCircle /> Verified
                    </div>
                  </div>

                  <div className="cert-content">
                    <h3>{cert.title}</h3>
                    <p className="cert-issuer">{cert.issuer} • {cert.date}</p>
                    
                    <div className="cert-skills">
                      {cert.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="cert-footer">
                    <div className="credential-code" title="Copy ID">
                      <FaFingerprint /> {cert.credentialId}
                    </div>
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn-verify-icon" title="View Certificate">
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <button className="scroll-btn right" onClick={() => scroll('right')}>
              <FaChevronRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Certifications;