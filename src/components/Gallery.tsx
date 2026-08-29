import { motion } from 'motion/react';

const images = [
  {
    src: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=800",
    alt: "Intervention sur site",
    span: "col-span-2 md:col-span-2 row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
    alt: "Unité extérieure Daikin",
    span: "col-span-1 md:col-span-1 row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=800",
    alt: "Filtres haute efficacité",
    span: "col-span-1 md:col-span-1 row-span-2"
  },
  {
    src: "https://cdn.prod.website-files.com/682318ab21ef86130bd97a00/68e637a07eca3d7987d7b050_climatisation-reversible-recente-telecommande-1024x614.jpg",
    alt: "Module intérieur design",
    span: "col-span-2 sm:col-span-1 md:col-span-1 row-span-1"
  }
];

export default function Gallery() {
  return (
    <section id="galerie" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 uppercase mb-3 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-cyan-600"></span>
            Réalisations
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Aperçu de nos installations.
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[150px] md:auto-rows-[220px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-3xl bg-slate-100 ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6 right-6 text-white font-medium text-sm md:text-base translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.alt}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
