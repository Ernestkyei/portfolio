import { ArrowUpRight } from "lucide-react";

export default function ProductsShowcase() {
  const products = [
    {
      title: "NexaPOS",
      subtitle: "Point of Sale & Business Management",
      status: "Live",
      desc: "A comprehensive Point of Sale and business management platform for retail stores, restaurants, pharmacies, and supermarkets. Built with offline-first reliability for African SMEs, handling high-volume sales, real-time inventory tracking, employee shifts, and detailed financial reporting.",
      link: "https://nexalab.com/products/pos",
      image: "/images/hero/NexaLabPOS.jpeg",
    },
    {
      title: "NexaEDU",
      subtitle: "School Management System",
      status: "Live",
      desc: "A complete School Management System (SaaS) built for private schools, academies, and colleges. Manages student enrollment, academic grading, fee collection, and provides dedicated portals for administrators, teachers, students, and parents from one centralized dashboard.",
      link: "https://nexalab.com/products/edu",
      image: "/images/hero/nexapos-poster.jpg",
    },
  ];

  return (
    <section className="py-24 px-6 sm:px-8 w-full" id="products">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl text-white font-semibold">
            Software Products
          </h2>

          <p className="mt-4 text-base text-white/60 leading-relaxed font-light">
            At NexaLab Technologies, we develop practical, scalable software products that help businesses, schools and organisations streamline operations, manage information and deliver better services.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {products.map((product) => (
            <a
              key={product.title}
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="relative w-full h-44 bg-gray-800 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-cover w-full h-full transition-all duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/600x400/1a1a2e/4a90e2?text=Preview+Coming+Soon";
                  }}
                />

                <span className="absolute top-2 right-2 bg-green-500/90 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  {product.status}
                </span>
              </div>

              <div className="p-4">
                <span className="text-xs text-blue-400 tracking-wider uppercase font-medium">
                  {product.subtitle}
                </span>

                <h3 className="text-white font-semibold mt-1.5 mb-2 text-lg">
                  {product.title}
                </h3>

                <p className="text-white/50 text-sm leading-relaxed mb-3 line-clamp-3">
                  {product.desc}
                </p>

                <div className="flex gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-2 text-sm px-3 py-1.5 bg-blue-500 group-hover:bg-blue-600 text-white rounded transition-colors">
                    Explore Product
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}