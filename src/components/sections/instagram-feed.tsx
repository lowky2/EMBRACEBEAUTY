"use client";

import { Instagram } from 'lucide-react';
import Link from 'next/link';

const InstagramFeed = () => {
  // Sample images from your MEDIA folder - you can replace these with your own photos
  const instagramImages = [
    "/MEDIA/BEAUTY/425739451_962816998788258_8492624074562188077_n.jpg",
    "/MEDIA/BEAUTY/425487865_1587615512071704_1611037758086250655_n.jpg",
    "/MEDIA/BEAUTY/434003149_6852568721515158_918008372988072829_n.jpg",
    "/MEDIA/BRIDAL/528735398_18233450050292380_7892259304028980470_n.jpg",
    "/MEDIA/BRIDAL/525504525_18233053939292380_1878210512252217656_n.jpg",
    "/MEDIA/ACADEMY/448590082_469902935619867_3449784144324809965_n.jpg",
    "/MEDIA/ACADEMY/448417050_449888357988189_6670046556726786974_n.jpg",
    "/MEDIA/ACADEMY/3.jpg"
  ];

  return (
    <section className="py-24 px-4 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-light text-foreground tracking-wide mb-4">
            Connect with us
          </h2>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {instagramImages.map((image, index) => (
            <Link 
              key={index} 
              href="https://www.instagram.com/embracebeautymua/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden cursor-pointer block"
            >
              <img
                src={image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className="text-center">
          <Link
            href="https://www.instagram.com/embracebeautymua/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-sm font-medium uppercase tracking-[2px] bg-accent text-accent-foreground py-4 px-12 transition-all duration-300 hover:bg-accent/90 hover:scale-105"
          >
            View More on Instagram
          </Link>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
