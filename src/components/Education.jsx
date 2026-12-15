const education = [
  {
    degree: 'Master of Science (M.Sc.) in Computer Science',
    period: 'Sep 2027 – Expected',
    school: 'Memorial University of Newfoundland',
    location: "St. John's, NL, Canada",
    description:
      'Admitted to the full-time Master of Science in Computer Science programme for Fall 2027. The programme will provide advanced study in computer science, software engineering, and modern computing systems.',
  },
  {
    degree: 'Bachelor of Science in Software Development',
    period: 'Sep 2023 – Jun 2026',
    school: 'Brigham Young University–Idaho',
    location: 'Rexburg, Idaho, United States',
    description:
      'Completed a bachelor’s degree focused on software development, programming, application design, and software engineering practices. Developed practical skills in building, testing, and maintaining software applications.',
  },
  {
    degree: 'Diploma in Database Technology',
    period: 'Sep 2015 – Dec 2016',
    school: 'IPMC College of Technology',
    location: 'Accra, Ghana',
    description:
      'Completed diploma studies in Database Technology, gaining foundational knowledge of database design, SQL, data management, and information systems.',
  },
]

const Education = () => (
  <section className="py-24 px-6 sm:px-8 w-full" id="education">
    <div className="mx-auto max-w-7xl">
      <div className="section-line">Education</div>
      <h2 className="font-display text-4xl text-white mb-4">Educational Journey</h2>
      <p className="text-white/60 max-w-2xl mb-12">
        My academic journey has provided a foundation in software development, database technology, and computer science, supporting my continued growth as a software engineer.
      </p>

      <div className="flex flex-col gap-8">
        {education.map((item) => (
          <div key={item.degree} className="border border-white/10 rounded-2xl p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-white text-xl font-semibold">{item.degree}</h3>
              <span className="text-accent text-sm">{item.period}</span>
            </div>
            <div className="text-white font-medium mt-1">{item.school}</div>
            <div className="text-white/50 text-sm">{item.location}</div>
            <p className="text-white/60 mt-3">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Education