import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gray-50 overflow-hidden pt-20 pb-5 sm:py-12 md:py-16">
      {/* Main Container: Removed flex, items-center, h-full. Added mx-auto to center content. */}
      <div className="relative w-full h-[72vh] max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Cards (Tightened positioning) */}
        <div className="md:hidden absolute top-4 right-2 w-[120px] h-[150px] bg-white rounded-xl shadow-lg rotate-[8deg] overflow-hidden z-0 pointer-events-none">
          <img src="/hero1.png" alt="Botanical greeting card" className="w-full h-full object-cover" />
        </div>
        <div className="md:hidden absolute bottom-1 left-2 w-[120px] h-[150px] bg-white rounded-xl shadow-lg rotate-[-8deg] overflow-hidden z-0 pointer-events-none">
          <img src="/hero2.png" alt="Birthday greeting card" className="w-full h-full object-cover" />
        </div>

        {/* Desktop Cards */}
        <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 xl:-translate-x-12 2xl:-translate-x-16 w-[160px] lg:w-[220px] xl:w-[280px] 2xl:w-[340px] z-0 pointer-events-none">
          <div className="relative aspect-[3/4] bg-white rounded-2xl xl:rounded-3xl shadow-2xl rotate-[-6deg] overflow-hidden">
            <img src="/hero1.png" alt="Botanical greeting card" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 xl:translate-x-12 2xl:translate-x-16 w-[160px] lg:w-[220px] xl:w-[280px] 2xl:w-[340px] z-0 pointer-events-none">
          <div className="relative aspect-[3/4] bg-white rounded-2xl xl:rounded-3xl shadow-2xl rotate-[6deg] overflow-hidden">
            <img src="/hero2.png" alt="Birthday greeting card" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        {/* Center Content */}
        {/* Added mx-auto to keep it centered horizontally since parent flex was removed */}
        <div className="relative z-10 w-full max-w-4xl mx-auto text-center px-2">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-purple-50 rounded-full mb-4 sm:mb-6">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] sm:text-xs font-bold text-purple-700 tracking-wide uppercase">
              Trusted by 50,000+ Creators
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight">
            Create <span className="text-purple-600">Magic</span> in Seconds
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed">
            The world's most sophisticated AI-powered greeting card generator.
            Professional designs, personalized messages, and instant delivery.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
              Get Started for Free
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <Link href="/dashboard">
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 rounded-xl font-medium transition-colors text-sm sm:text-base">
                View Templates
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}