import React, { useRef } from 'react';
import { FaTrophy, FaAward, FaCrown, FaLightbulb, FaBookOpen, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const AchievementsHonors = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      // Scroll by roughly 1 card width (1/2 of the viewport container)
      const scrollAmount = current.clientWidth / 2;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const achievements = [
    {
      title: "Bharat Academix CodeQuest",
      issuer: "Unstop",
      date: "1 Jul 2026",
      description: "Ranked among competitive participants in the national coding and fullstack development challenge.",
      skills: ["Java", "AI & ML", "Competitive Programming"],
      link: "/Unstop_BharatSeva_certification.pdf",
      icon: <FaAward color="#ec4899" />
    },
    {
      title: "National Level Article Writing Competetion",
      issuer: "Academic Decipher",
      date: "06 Mar 2026",
      description: "Ranked among competitive participants in the national level article writing.",
      skills: ["Academic Writing", "Creative Writing"],
      link: "/National_level_article(aademic Decipher).pdf",
      icon: <FaAward color="#ec4899" />
    },
     {
      title: "My Bharat Budget Quest 2026",
      issuer: "Ministry of Youth Affairs and Sports",
      date: "17 Feb 2026",
      description: "Successfully participated in the national budget quest testing economic and financial analysis skills.",
      skills: ["Financial Analysis", "Budget Management"],
      link: "/MyBharat_2026.jpeg",
      icon: <FaCrown color="#06b6d4" />
    },
      {
      title: "Paper Presentation in PEN TO PODIUM",
      issuer: "Madanapalle Institute of Technology & Science",
      date: "12 Sep 2025",
      description: "Presented research article 'Sustainable Agriculture with Precision Agriculture Technologies', emphasizing data-driven farming methods.",
      skills: ["Precision Agriculture", "Scientific Writing", "Presentation"],
      link: "/Mits_paper_presentation.PDF",
      icon: <FaBookOpen color="#10b981" />
    },
       {
      title: "Certified Innovation Ambassador (IA)",
      issuer: "AICTE (Institution's Innovation Council, Ministry of Education)",
      date: "9 Sep 2025",
      description: "Completed advanced training in Entrepreneurship Development, Pre-Incubation & Incubation Management, and Intellectual Property Rights (IPR) & Technology Transfer.",
      skills: ["Incubation Management", "Entrepreneurship", "IPR & Technology Transfer"],
      link: "/Innovation_Ambassador_IA_merged.pdf",
      icon: <FaLightbulb color="#3b82f6" />
    },
     {
      title: "3rd Winner in Paper Presentation (AITHERONML 2K25)",
      issuer: "Kuppam Engineering College",
      date: "22 Aug 2025",
      description: "Won 3rd place for presenting our research on advanced machine learning algorithms and their applications in modern technologies.",
      skills: ["Presentation Skills", "Documentation Work", "Problem Solving", "Machine Learning"],
      link: "/KUPPAM_3RD_WINNER.pdf",
      icon: <FaTrophy color="#f59e0b" />
    },
    {
      title: "Paper Presentation (CRATE-2025)",
      issuer: "Vemu Institute of Technology",
      date: "28 Feb 2025",
      description: "Presented research paper 'Predictive Analysis with AI and ML for Digital Marketing: Boosting Customer Engagement and ROI'.",
      skills: ["Predictive Analysis", "AI & ML", "Explainable AI"],
      link: "/vemu_paper_presentation.pdf",
      icon: <FaBookOpen color="#8b5cf6" />
    },
     {
      title: "Academic Excellence Award",
      issuer: "Mother Theresa Institute of Engineering and Technology",
      date: "2023-2024",
      description: "Achieved Academic Excellence Award for outstanding academic performance during the academic year 2023-2024.",
      skills: ["Academic Excellence"],
      link: "/Nithin_Academic_Excellence.pdf",
      icon: <FaBookOpen color="#8b5cf6" />
    }
  ];

  return (
    <>
      <style>{`
        .achievements-honors-section {
          background: transparent;
          padding: 100px 0;
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--border-color);
        }

        .achievements-honors-container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 20px;
          width: 100%;
        }

        /* --- HEADING AURA GLOW --- */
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
          text-shadow: 
            0 0 10px rgba(37, 99, 235, 0.2),
            0 0 20px rgba(37, 99, 235, 0.15),
            0 0 40px rgba(37, 99, 235, 0.1);
        }

        .achievements-honors-section:hover .section-title {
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
        }

        /* --- SLIDER WRAPPER --- */
        .achievements-slider-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* --- HORIZONTAL SCROLL GRID --- */
        .achievements-grid {
          display: flex;
          overflow-x: auto;
          gap: 20px;
          width: 100%;
          padding: 20px 5px;
          scroll-behavior: smooth;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
        }

        .achievements-grid::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }

        /* --- SCROLL BUTTONS --- */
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

        /* --- CARD STYLING (Displays exactly 2 on desktop) --- */
        .honor-card {
          min-width: calc(50% - 20px);
          flex: 0 0 auto;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 30px var(--shadow-color);
          box-sizing: border-box;
        }

        .honor-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 4px;
          background: linear-gradient(90deg, var(--accent-color), #7c3aed);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .honor-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px var(--shadow-color), 0 0 30px rgba(37, 99, 235, 0.25);
          border-color: var(--accent-color);
        }

        .honor-card:hover::before {
          opacity: 1;
        }

        .honor-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .honor-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: var(--bg-secondary);
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 1.5rem;
          transition: all 0.3s ease;
        }

        .honor-card:hover .honor-icon-wrapper {
          background: var(--accent-color);
          color: white !important;
          transform: scale(1.1);
        }

        .honor-card:hover .honor-icon-wrapper svg {
          color: white !important;
        }

        .btn-doc {
          color: var(--text-secondary);
          transition: all 0.3s ease;
          font-size: 1.1rem;
          text-decoration: none;
        }

        .btn-doc:hover {
          color: var(--accent-color);
          transform: scale(1.1) rotate(15deg);
        }

        .honor-details h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .honor-issuer {
          font-size: 0.85rem;
          color: var(--accent-color);
          font-weight: 600;
          margin-bottom: 12px;
        }

        .honor-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .honor-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .honor-skill-tag {
          font-size: 0.75rem;
          background: var(--bg-secondary);
          color: var(--text-secondary);
          padding: 4px 10px;
          border-radius: 8px;
          font-weight: 600;
          border: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }

        .honor-card:hover .honor-skill-tag {
          border-color: var(--accent-color);
          color: var(--text-primary);
        }

        @media (max-width: 900px) {
          .scroll-btn { display: none; }
          .honor-card {
            min-width: 85%;
          }
          .section-title { font-size: 2.2rem; }
        }
      `}</style>

      <section id="achievements" className="section achievements-honors-section">
        <div className="achievements-honors-container">
          
          <div className="section-header">
            <h2 className="section-title">Achievements & Honors</h2>
            <p className="section-subtitle">
              Milestones, awards, and competitive programming highlights.
            </p>
          </div>

          <div className="achievements-slider-wrapper">
            <button className="scroll-btn left" onClick={() => scroll('left')}>
              <FaChevronLeft />
            </button>

            <div className="achievements-grid" ref={scrollRef}>
              {achievements.map((item, idx) => (
                <div className="honor-card" key={idx}>
                  <div className="honor-top">
                    <div className="honor-icon-wrapper">
                      {item.icon}
                    </div>
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn-doc" title="View Document">
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>

                  <div className="honor-details">
                    <h3>{item.title}</h3>
                    <div className="honor-issuer">{item.issuer} • {item.date}</div>
                    <p className="honor-desc">{item.description}</p>
                  </div>

                  <div className="honor-skills">
                    {item.skills.map((skill, sIdx) => (
                      <span className="honor-skill-tag" key={sIdx}>{skill}</span>
                    ))}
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

export default AchievementsHonors;
