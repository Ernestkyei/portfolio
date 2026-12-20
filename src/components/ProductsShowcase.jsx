import { ArrowUpRight } from "lucide-react";
import nexaposImage from "../assets/NEXAPOS.jpeg";
import nexeduImage from "../assets/NEXAEDU.jpeg";

export default function ProductsShowcase() {
  const products = [
    {
      title: "NexaPOS",
      subtitle: "Point of Sale",
      status: "Live",
      desc: "A complete point-of-sale and business management platform for retail stores, restaurants, and pharmacies. Manage sales, inventory, and daily operations from one place, with offline-first reliability to keep your business moving even when your internet connection is unavailable. Built-in financial reporting helps you track performance and make informed decisions.",
      link: "https://nexapos-frontend-t5mk.onrender.com/",
      image: nexaposImage,
    },
    {
      title: "NexaEDU",
      subtitle: "School Management",
      status: "Live",
      desc: "A complete school management system for private schools and academies. Simplify student enrollment, attendance, grading, fee collection, and day-to-day administration in one platform. Dedicated parent portals make it easier to follow student progress, while clear records help staff and school leaders stay organised.",
      link: "https://nexalab.com/products/edu",
      image: nexeduImage,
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

          <p className="mt-4 text-base text-white/60 leading-relaxed font-medium">
            At NexaLab Technologies, we build practical, scalable software that helps businesses and schools simplify everyday work. Our products bring essential tools into one place, reduce manual tasks, and give teams clearer information to support better decisions as they grow.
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
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1c] shadow-sm transition-all duration-300 hover:border-white/20 w-full"
            >
              {/* Top Dark Image Cap */}
              <div
                className={`relative w-full bg-[#1e293b] flex items-center justify-center overflow-hidden ${
                  product.title === "NexaEDU" ? "h-52" : "h-44"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                    product.title === "NexaEDU" ? "object-contain" : "object-cover"
                  }`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'block';
                  }}
                />
                <span 
                  style={{ display: 'none' }}
                  className="text-slate-400 text-2xl font-bold tracking-wide"
                >
                  Product Image
                </span>

                {/* Category/Subtitle Pill */}
                <span className="absolute top-3 left-3 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-[10px] font-bold text-white border border-white/20">
                  {product.subtitle}
                </span>

                {/* Live Badge */}
                <span className="absolute top-3 right-3 bg-green-500/90 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  {product.status}
                </span>
              </div>

              {/* Bottom Dark Content */}
              <div className="p-5 flex flex-col flex-1 bg-[#0a0f1c]">
                <h3 className="text-base font-bold text-white mb-1">
                  {product.title}
                </h3>
                <p className="text-sm font-medium text-white/60 leading-relaxed mb-4 flex-1">
                  {product.desc}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                    Commercial SaaS
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-blue-600">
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