"use client";

import Link from 'next/link';

// Image arrays for each category - using proper relative paths
const beautyImages = [
  "/MEDIA/BEAUTY/467615199_8854614304596030_6099031214354026796_n.jpg",
  "/MEDIA/BEAUTY/425739451_962816998788258_8492624074562188077_n.jpg",
  "/MEDIA/BEAUTY/425487865_1587615512071704_1611037758086250655_n.jpg",
  "/MEDIA/BEAUTY/434003149_6852568721515158_918008372988072829_n.jpg"
];

const bridalImages = [
  "/MEDIA/BRIDAL/528735398_18233450050292380_7892259304028980470_n.jpg",
  "/MEDIA/BRIDAL/525504525_18233053939292380_1878210512252217656_n.jpg"
];

const academyImages = [
  "/MEDIA/ACADEMY/448590082_469902935619867_3449784144324809965_n.jpg",
  "/MEDIA/ACADEMY/448417050_449888357988189_6670046556726786974_n.jpg",
  "/MEDIA/ACADEMY/448418064_486313650571785_7221624066313996297_n.jpg"
];

// Static image display component for each category
function CategoryImage({ images, title }: { images: string[], title: string }) {
  // Just show the first image from each category
  const firstImage = images[0];

  return (
    <div className="relative h-80 overflow-hidden">
      <img
        src={firstImage}
        alt={`${title} - ${firstImage.split('/').pop()?.split('.')[0]}`}
        className="w-full h-full object-cover"
        style={{
          objectPosition: 'center 30%' // Shift image down by 30% to show top of heads
        }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-colors duration-300" />
    </div>
  );
}

export default function ServiceCategories() {
            const services = [
            {
              title: "BEAUTY",
              images: beautyImages,
              href: "/book"
            },
            {
              title: "BRIDAL", 
              images: bridalImages,
              href: "/book"
            },
            {
              title: "ACADEMY",
              images: academyImages,
              href: "/book"
            }
          ];

  return (
    <section className="py-20 px-4 grainy-bg portfolio-service-section">
      <div className="max-w-7xl mx-auto">
        
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden bg-white shadow-lg transition-transform duration-300 hover:scale-105"
            >
              <CategoryImage 
                images={service.images} 
                title={service.title} 
              />
              
              <div className="p-8 text-center">
                <h3 className="font-display text-2xl font-medium uppercase tracking-[2px] text-dark-section mb-3">
                  {service.title}
                </h3>
                
                <Link
                  href={service.href}
                  className="inline-block font-body text-sm font-medium uppercase tracking-[1px] bg-accent text-accent-foreground py-3 px-8 transition-colors hover:bg-accent/80"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}