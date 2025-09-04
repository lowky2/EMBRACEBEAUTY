import Link from 'next/link';

export default function AboutArtist() {
  return (
    <section className="relative w-full mt-16">
      <div className="bg-gradient-to-br from-pink-50 via-white to-pink-100">
        <div className="max-w-7xl mx-auto">
          {/* Mobile Layout - Single Column */}
          <div className="block md:hidden">
            {/* Photo Section */}
            <div className="relative">
              <img
                src="/MEDIA/OWNER/3.jpg"
                alt="Emilia - Founder of Embrace Beauty"
                className="w-full h-[400px] object-cover"
              />
            </div>
            
            {/* Content Section - Connected to photo */}
            <div className="px-6 py-12 -mt-8 relative z-10">
              <div className="bg-white/90 backdrop-blur-sm rounded-t-3xl p-8 shadow-lg">
                <p className="font-body text-sm font-medium uppercase tracking-[3px] text-muted-foreground mb-4 text-center">
                  ENTER AS STRANGERS, LEAVE AS FRIENDS
                </p>
                              <h2 className="font-display text-xl font-light text-foreground mb-6 italic text-center">
                Hello Gorgeous!
              </h2>
                <p className="font-body text-base leading-relaxed text-muted-foreground mb-6 text-center">
                  The most amazing thing a woman can do is to embrace her confidence, her beauty, and her uniqueness. At Embrace Beauty, we specialize in luxury makeup services, bridal artistry, and professional courses to help you feel and look your absolute best.
                </p>
                <div className="mb-6 text-center">
                  <p className="font-body text-base text-muted-foreground italic">
                    – Emilia, Founder of Embrace Beauty
                  </p>
                </div>
                <div className="text-center">
                  <Link
                    href="/book"
                    className="inline-block font-body text-sm font-medium uppercase tracking-[1px] border-2 border-accent bg-accent text-white py-3 px-8 transition-colors hover:bg-accent/90"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Two Columns */}
          <div className="hidden md:grid md:grid-cols-2 min-h-[600px]">
            {/* Left Side - Text Content */}
            <div className="bg-dark-section flex flex-col justify-center px-8 md:px-16 py-16">
              <div className="max-w-md">
                <p className="font-body text-sm font-medium uppercase tracking-[3px] text-primary-foreground mb-6">
                  ENTER AS STRANGERS, LEAVE AS FRIENDS
                </p>
                <h2 className="font-display text-xl md:text-2xl font-light text-primary-foreground mb-8 italic">
                  Hello Gorgeous!
                </h2>
                <p className="font-body text-base leading-relaxed text-primary-foreground mb-8">
                  The most amazing thing a woman can do is to embrace her confidence, her beauty, and her uniqueness. At Embrace Beauty, we specialize in luxury makeup services, bridal artistry, and professional courses to help you feel and look your absolute best.
                </p>
                <div className="mb-8">
                  <p className="font-body text-base text-primary-foreground italic">
                    – Emilia, Founder of Embrace Beauty
                  </p>
                </div>
                                 <Link
                   href="/book"
                   className="inline-block font-body text-sm font-medium uppercase tracking-[1px] border-2 border-primary-foreground bg-transparent text-primary-foreground py-3 px-8 transition-colors hover:bg-primary-foreground hover:text-dark-section"
                 >
                   Learn More
                 </Link>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative">
              <img
                src="/MEDIA/OWNER/3.jpg"
                alt="Emilia - Founder of Embrace Beauty"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}