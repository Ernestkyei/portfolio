
import { useState } from 'react';
import { motion } from 'framer-motion';

import messageImg from '../assets/message.png';
import adminDashboardMessagingApp from '../assets/adminDashbaordMessagingApp.png';
import mentorpathImg from '../assets/mentorpath.png';
import databundleImg from '../assets/databundle.png';
import trackImg from '../assets/track.png';
import aiAdmin from '../assets/ai email agent admin.png';
import aiClient from '../assets/client frontend.png';
import Admindatabundle from '../assets/Admindatabundle.png';

const projects = [
  {
    type: 'Independent Project · Live',
    title: 'AI Email Agent – Intelligent Email Automation Platform',
    desc: 'AI-powered email automation platform that receives and processes incoming emails, uses AI to classify messages, and routes them through automated workflows. Includes a client frontend and admin dashboard for email management, classification results, review workflows, and audit logs.',
    live: 'https://ai-email-agent-frontend.onrender.com/',
    admin: 'https://ai-email-agent-admin.onrender.com/login',
    image: aiClient,
    imageAlt:
      'AI Email Agent client frontend showing intelligent email automation',
    adminImage: aiAdmin,
    adminImageAlt:
      'AI Email Agent admin dashboard showing email management and classification',
  },
  {
    type: 'Independent Project · Live',
    title: 'DataBundle Marketplace – E-Commerce Platform',
    desc: 'Full-stack e-commerce platform for purchasing mobile data bundles across MTN, Vodafone, AirtelTigo, and Glo in Ghana. Features user authentication, Paystack payment integration, real-time stock management, and instant data delivery. Admin dashboard for managing bundles, orders, and users.',
    live: 'https://client-0eyf.onrender.com',
    admin: 'https://admin-wt9c.onrender.com/auth',
    image: databundleImg,
    imageAlt:
      'DataBundle marketplace showing mobile data bundles for MTN, Vodafone, AirtelTigo, and Glo',
    adminImage: Admindatabundle,
    adminImageAlt:
      'DataBundle Marketplace admin dashboard showing bundles, orders, and users',
  },
  {
    type: 'Independent Project · Live',
    title: 'MentorPath – Self-Paced Mentoring Platform',
    desc: 'Complete self-paced mentoring platform where users learn through structured modules with dedicated mentor avatars. Features user authentication, video player with pictorial tutor, module completion tracking, streak counter, and milestone achievements.',
    live: 'https://mentorship-frontend-e05o.onrender.com',
    image: mentorpathImg,
    imageAlt:
      'MentorPath platform showing course player with mentor avatar',
  },
  {
    type: 'Independent Project · Live',
    title: 'Tracking System – Package Delivery Tracker',
    desc: 'Package delivery tracking system where customers scan QR codes on their packages to confirm delivery. Real-time updates sync to the system instantly. Includes driver portal for delivery management and admin dashboard for monitoring all deliveries and ensuring secure transactions.',
    live: 'https://swifttrack-jlib.onrender.com',
    image: trackImg,
    imageAlt:
      'Package delivery tracking system with QR code scanning',
  },
  {
    type: 'Independent Project · Live',
    title: 'Full-Stack Messaging Platform',
    desc: 'Real-time messaging application with a user-facing frontend and full admin dashboard. Features real-time chat, user management, message logs, JWT authentication, automated password reset via email, and administrative controls for monitoring users and messaging activity.',
    live: 'https://message-app-rpgx.onrender.com/',
    admin: 'https://message-app-admin-panel.onrender.com',
    image: messageImg,
    imageAlt: 'Messaging platform showing real-time chat interface',
    adminImage: adminDashboardMessagingApp,
    adminImageAlt:
      'Messaging application admin dashboard showing user and message management',
  },
];

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src =
      'https://placehold.co/600x400/1a1a2e/4a90e2?text=Preview+Coming+Soon';
  };

  return (
    <section className="py-24 px-6 sm:px-8 w-full" id="projects">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <span className="text-blue-400 text-sm tracking-widest uppercase font-medium">
            Projects
          </span>

          <h2 className="text-3xl text-white mt-2 font-semibold">
            What I've built

            <span className="block text-sm text-white/40 font-light mt-1">
              {projects.length} projects and counting
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, index) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="relative w-full h-44 bg-gray-800 overflow-hidden">
                <img
                  src={
                    hoveredIndex === index && p.adminImage
                      ? p.adminImage
                      : p.image
                  }
                  alt={
                    hoveredIndex === index && p.adminImage
                      ? p.adminImageAlt || `${p.title} admin dashboard`
                      : p.imageAlt || p.title
                  }
                  onError={handleImageError}
                  className="object-cover w-full h-full transition-all duration-300"
                />

                {p.live && (
                  <span className="absolute top-2 right-2 bg-green-500/90 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                    Live
                  </span>
                )}

                {p.adminImage && hoveredIndex === index && (
                  <span className="absolute bottom-2 left-2 bg-purple-500/90 text-white text-xs px-2 py-0.5 rounded-full">
                    Admin Dashboard
                  </span>
                )}
              </div>

              <div className="p-4">
                <span className="text-xs text-blue-400 tracking-wider uppercase font-medium">
                  {p.type}
                </span>

                <h3 className="text-white font-semibold mt-1.5 mb-2 text-lg">
                  {p.title}
                </h3>

                <p className="text-white/50 text-sm leading-relaxed mb-3 line-clamp-3">
                  {p.desc}
                </p>

                <div className="flex gap-2 flex-wrap">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                    >
                      Live Demo
                    </a>
                  )}

                  {p.admin && (
                    <a
                      href={p.admin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white rounded transition-colors"
                    >
                      Admin
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
