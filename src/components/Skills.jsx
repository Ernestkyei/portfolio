const skillGroups = [
  {
    category: 'Front-End Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Responsive Web Design'],
  },
  {
    category: 'Back-End Development',
    skills: ['Node.js', 'Express.js', 'NestJS', 'RESTful APIs', 'Authentication & Authorization', 'Role-Based Access Control'],
  },
  {
    category: 'Databases & Data Management',
    skills: ['PostgreSQL', 'MongoDB', 'Database Design', 'SQL', 'Data Modelling'],
  },
  {
    category: 'Tools, Deployment & Integration',
    skills: ['Git', 'GitHub', 'Docker', 'Render', 'CI/CD', 'Third-Party API Integration', 'Paystack', 'Gmail API'],
  },
  {
    category: 'Engineering & Professional Skills',
    skills: [
      'Software Architecture',
      'System Design',
      'Test-Driven Development',
      'Problem-Solving',
      'Debugging & Troubleshooting',
      'Technical Project Management',
      'Team Collaboration',
      'Product Development',
    ],
  },
]

const Skills = () => (
  <section className="py-24 px-6 sm:px-8 w-full" id="skills">
    {/* Changed max-w-5xl to max-w-7xl to align with the rest of the sections */}
    <div className="mx-auto max-w-7xl">
      <div className="section-line">Technical Skills</div>
      <h2 className="font-display text-4xl text-white mb-12">What I work with</h2>
      
      <div className="flex flex-col gap-10">
        {skillGroups.map(group => (
          <div key={group.category}>
            <div className="text-accent text-xs tracking-widest uppercase mb-4">{group.category}</div>
            <div className="flex flex-wrap gap-3">
              {group.skills.map(skill => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Skills