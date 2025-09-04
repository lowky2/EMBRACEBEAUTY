"use client";

import React from 'react';

export const ProductsInUse = () => {
  const luxuryBrands = [
    { name: "MAC", id: "mac" },
    { name: "NARS", id: "nars" },
    { name: "Dior", id: "dior" },
    { name: "Charlotte Tilbury", id: "charlotte-tilbury" },
    { name: "Chanel", id: "chanel" },
    { name: "Tom Ford", id: "tom-ford" },
    { name: "Bobbi Brown", id: "bobbi-brown" },
    { name: "Laura Mercier", id: "laura-mercier" },
    { name: "Fenty Beauty", id: "fenty-beauty" },
    { name: "Rare Beauty", id: "rare-beauty" }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-medium uppercase tracking-[2px] text-secondary-text mb-4">
            PRODUCTS IN USE
          </h2>
          <div className="w-24 h-0.5 bg-accent mx-auto"></div>
        </div>

        {/* Brand Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {luxuryBrands.map((brand, index) => (
            <div
              key={brand.id}
              className="group flex items-center justify-center h-24 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 ease-in-out hover:-translate-y-1 animate-fade-in-up"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <div className="text-center px-4">
                <span className="font-display text-lg font-medium text-secondary-text tracking-wide group-hover:text-accent transition-colors duration-300">
                  {brand.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Message */}
        <div className="text-center mt-16">
          <p className="font-body text-base text-accent-text max-w-2xl mx-auto leading-relaxed">
            We exclusively use premium, professional-grade cosmetics from the world's most trusted luxury makeup brands to ensure flawless, long-lasting results for every client.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductsInUse;