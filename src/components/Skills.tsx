import "./styles/Skills.css";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "Bootstrap", "HTML", "CSS"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "SQL"],
  },
  {
    title: "Tools & Version Control",
    skills: ["Git", "GitHub", "NumPy", "Pandas"],
  },
  {
    title: "Core CS & Soft Skills",
    skills: ["Problem Solving", "Teamwork", "Communication", "Collaboration"],
  },
  {
    title: "Competitive Programming",
    skills: ["500+ problems solved on LeetCode"],
  },
  {
    title: "Core Subjects",
    skills: ["DSA", "Operating Systems", "DBMS", "Computer Networks"],
  },
];

const Skills = () => {
  return (
    <div className="skills-section section-container" id="skills">
      <div className="skills-container">
        <h2>
          My <span>&</span>
          <br /> Skills
        </h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skills-card" key={index}>
              <h4>{category.title}</h4>
              <div className="skills-tags">
                {category.skills.map((skill, i) => (
                  <div className="skill-tag" key={i}>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
