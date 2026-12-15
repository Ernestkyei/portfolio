
const experience = [
  {
    category: 'Business Ownership & Leadership',
    positions: [
      {
        title: 'Founder & CEO',
        company: 'NexaLab Technologies Limited',
        period: 'Mar 2019 – Present',
        description:
          'Founded and lead NexaLab Technologies Limited, a registered Ghanaian software development and digital solutions business. Responsible for business strategy, software product development, client engagement, and technical operations. Lead the development and delivery of digital solutions, including NexaPOS, a point-of-sale platform, and NexaEDU, an education management system. Also oversee database administration, IT infrastructure, system maintenance, and application deployment.',
      },
    ],
  },
  {
    category: 'Professional Employment',
    positions: [
      {
        title: 'Backend Developer',
        company: 'StackBridge Digital I.T. Solutions',
        period: 'Dec 2016 – Feb 2019',
        description:
          'Worked on the development and maintenance of server-side applications, implementing backend functionality, managing database operations, developing application logic, and supporting API integrations. Contributed to debugging, testing, and improving software systems to ensure reliable application performance.',
      },
      {
        title: 'Junior Software Developer',
        company: 'AccraGrid Technologies',
        period: 'Jan 2016 – Oct 2016',
        description:
          'Participated in software development activities, assisting with the implementation of application features, software testing, debugging, and technical troubleshooting. Supported application maintenance and code improvements while gaining practical experience in software development processes.',
      },
      {
        title: 'Data Transfer Specialist',
        company: 'Pro-Digital',
        period: 'Feb 2015 – Nov 2015',
        description:
          'Handled digital data transfer and electronic record management, ensuring information was accurately processed, organised, and verified. Supported data migration activities, maintained organised digital records, and addressed basic data-transfer issues.',
      },
    ],
  },
];

const Experience = () => (
  <section className="w-full px-6 py-24 sm:px-8" id="experience">
    <div className="mx-auto max-w-7xl">
      <div className="section-line">Experience</div>

      <h2 className="mb-5 font-display text-4xl text-white">
        Professional Experience
      </h2>

      <p className="mb-12 max-w-3xl text-base text-white/60 leading-relaxed font-light">
        My professional background spans software engineering,
        backend development, business ownership, and IT operations.
        Alongside my professional responsibilities, I pursued further
        technical education through evening studies, strengthening my
        foundation in software development and database technology.
      </p>

      <div className="space-y-12">
        {experience.map((group) => (
          <div key={group.category}>
            <h3 className="mb-6 text-xs tracking-widest uppercase text-accent">
              {group.category}
            </h3>

            <div className="space-y-8">
              {group.positions.map((position) => (
                <article
                  key={`${position.company}-${position.title}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white leading-snug">
                        {position.title}
                      </h4>

                      <p className="mt-1 text-base font-medium text-blue-400">
                        {position.company}
                      </p>
                    </div>

                    <span className="text-sm text-gray-400 sm:text-right shrink-0">
                      {position.period}
                    </span>
                  </div>

                  <p className="mt-5 text-base text-white/60 leading-relaxed font-light">
                    {position.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
