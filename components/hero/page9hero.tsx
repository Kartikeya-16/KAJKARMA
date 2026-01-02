'use client';

import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative w-full h-[500px] sm:h-[550px] md:h-[600px] lg:h-[700px] xl:h-[700px] overflow-hidden font-sans">
      {/* Background Image with Person */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br ">

          <Image
          src="/page9 hero.png"
          alt="Hero Background"
          fill
          className="object-cover object-center "
          priority
          quality={100}
        />

      
      </div>

    
    </section>
  );
}
