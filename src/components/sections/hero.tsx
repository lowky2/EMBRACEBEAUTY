import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <iframe
        src="https://player.vimeo.com/video/1114435166?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&muted=1&background=1&quality=1080p"
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute top-1/2 left-1/2 w-[177.77vh] h-[56.25vw] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 z-0"
        title="Background Video"
      />

      <div className="absolute inset-0 bg-[#6B625A] opacity-40 z-[1]" />
      
      {/* White Icon - Centered on top of video */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[2]">
        <img
          src="/MEDIA/WHITE ICON.png"
          alt="Embrace Beauty Icon"
          className="w-96 h-96 object-contain animate-spin-float"
        />
      </div>
      
      <div className="relative z-[3] flex flex-col items-center justify-end h-full px-4 pb-16 text-center text-primary">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <Link
            href="/book"
            className="font-body text-sm font-medium uppercase tracking-[1px] bg-accent text-accent-foreground py-4 px-8 transition-colors hover:bg-accent/80 min-w-[170px] text-center"
          >
            Book Now
          </Link>
          <Link
            href="/academy"
            className="font-body text-sm font-medium uppercase tracking-[1px] border-2 border-primary bg-transparent text-primary py-4 px-8 transition-colors hover:bg-primary hover:text-primary-foreground min-w-[170px] text-center"
          >
            Academy
          </Link>
        </div>
      </div>
    </section>
  );
}