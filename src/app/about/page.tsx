"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Zap, Shield, Users, Globe, ArrowRight, Wand2, Brain, Lock } from "lucide-react";

// CONFIGURATION
const IMAGE_PATHS = {
  hero: "/img7.jpg",
  vision: "/img5.jpg", 
  sustainability: "/img6.jpg",
  community: "/img9.jpg",
} as const;

// UTILITY COMPONENTS

interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  inverse?: boolean;
}

function SectionHeading({ 
  children, 
  subtitle, 
  align = "left", 
  inverse = false 
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : ""}`}>
      {subtitle && (
        <span className={`inline-block text-[10px] font-bold tracking-[0.35em] uppercase mb-4 ${
          inverse ? "text-purple-200" : "text-purple-600"
        }`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight ${
        inverse ? "text-white" : "text-gray-900"
      }`}>
        {children}
      </h2>
    </div>
  );
}

interface StatItemProps {
  value: string;
  label: string;
}

function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl md:text-3xl font-black text-purple-600">
        {value}
      </span>
      <span className="text-[10px] font-bold tracking-[0.2em] uppercase mt-2 text-gray-500">
        {label}
      </span>
    </div>
  );
}

interface PrincipleCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function PrincipleCard({ icon, title, description }: PrincipleCardProps) {
  return (
    <div className="p-5 md:p-6 bg-white rounded-2xl border border-purple-100 hover:border-purple-300 hover:shadow-lg transition-all">
      <div className="w-10 h-10 mb-4 flex items-center justify-center bg-purple-50 rounded-xl text-purple-600">
        {icon}
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </div>
  );
}

// MAIN COMPONENT

export default function About(): React.ReactNode {
  return (
    <main className="bg-white text-gray-900 font-[system-ui] overflow-x-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        {/* Hero Image Overlay */}
        <div className="absolute inset-0">
          <Image
            src={IMAGE_PATHS.hero}
            alt="AI background"
            fill
            className="object-cover opacity-20 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-purple-900/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 py-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[10px] font-bold tracking-[0.3em] text-purple-100 uppercase mb-6 border border-white/20">
            <Sparkles className="w-3 h-3" />
            AI-Powered Platform
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
            Create Magic with
            <br className="hidden sm:block" />
            <span className="text-purple-200">Intelligent Design</span>
          </h1>
          
          <p className="text-purple-100/90 max-w-2xl mx-auto text-base md:text-lg font-medium leading-relaxed">
            The world's most advanced AI greeting card generator. 
            Personalized messages, stunning designs, delivered instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href="/login">
             <button className="px-8 py-4 bg-white text-purple-700 rounded-xl font-bold text-sm hover:bg-purple-50 transition-colors flex items-center justify-center gap-2">
              Start Creating Free
              <ArrowRight className="w-4 h-4" />
            </button>
            </a>
           <a href="/dashboard">
             <button className="px-8 py-4 bg-white/10 text-white border border-white/30 rounded-xl font-bold text-sm hover:bg-white/20 transition-colors">
              Watch Demo
            </button>
           </a>
           
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-9xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">
          
          {/* Text Content */}
          <div className="space-y-6">
            <SectionHeading subtitle="Our Vision">
              AI That Understands You
            </SectionHeading>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2024, we believe technology should amplify human creativity, not replace it.
              </p>
              <p>
                Our AI learns your style, tone, and preferences to generate greeting cards that feel authentically <em>you</em>.
              </p>
              <p className="font-semibold text-gray-900">
                Today, 50,000+ creators trust our platform to express emotions that words alone can't capture.
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-8 pt-6 border-t border-purple-100">
              <StatItem value="50k+" label="Active Users" />
              <StatItem value="2M+" label="Cards Created" />
              <StatItem value="99.9%" label="Uptime" />
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100">
              <Image
                src={IMAGE_PATHS.vision}
                alt="AI Vision"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Floating AI badge */}
              <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur rounded-full border border-purple-200 shadow-sm">
                <span className="text-[10px] font-bold text-purple-700 flex items-center gap-1">
                  <Brain className="w-3 h-3" />
                  AI v2.4
                </span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-9xl mx-auto px-6 md:px-8">
          <SectionHeading subtitle="Why Choose Us" align="center">
            Powerful AI Features
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <PrincipleCard 
              icon={<Wand2 className="w-5 h-5" />}
              title="Smart Generation"
              description="Our AI analyzes your input to suggest perfect designs, messages, and layouts in seconds."
            />
            <PrincipleCard 
              icon={<Shield className="w-5 h-5" />}
              title="Privacy First" 
              description="Your data stays yours. We never train on personal messages without explicit consent."
            />
            <PrincipleCard 
              icon={<Users className="w-5 h-5" />}
              title="Collaborative"
              description="Invite friends to co-create cards, add comments, and approve designs together."
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-9xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-center">
          
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <SectionHeading subtitle="Simple Process" align="left">
              Create in 3 Steps
            </SectionHeading>
            
            <div className="space-y-5">
              {[
                { step: "01", title: "Describe", desc: "Tell our AI the occasion, recipient, and vibe you want." },
                { step: "02", title: "Customize", desc: "Pick from AI-generated options or tweak every detail." },
                { step: "03", title: "Send", desc: "Download, print, or send digitally with one click." }
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-black flex items-center justify-center text-sm">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="/dashboard"> <button className="mt-4 inline-flex items-center gap-2 text-purple-600 font-bold text-sm hover:text-purple-700 transition-colors">
              Try it now <ArrowRight className="w-4 h-4" />
            </button></a>
           
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-indigo-50 to-purple-50 border border-purple-100">
              <Image
                src={IMAGE_PATHS.sustainability}
                alt="How it works"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Step indicators overlay */}
              <div className="absolute inset-0 flex items-center justify-center gap-2 p-6">
                {[1,2,3].map(i => (
                  <div key={i} className={`w-3 h-3 rounded-full ${i===2 ? 'bg-purple-600' : 'bg-purple-200'}`} />
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* TRUST & SECURITY */}
      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-9xl mx-auto px-6 md:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 border border-purple-400/30 text-[10px] font-bold tracking-[0.3em] uppercase mb-5 text-purple-300">
              Enterprise Ready
            </span>
            <h2 className="text-3xl md:text-4xl font-black">
              Built for Trust & Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors">
              <div className="text-purple-400 mb-4"><Lock className="w-5 h-5" /></div>
              <h4 className="font-bold text-sm mb-2">End-to-End Encryption</h4>
              <p className="text-white/60 text-xs leading-relaxed">Your messages are encrypted in transit and at rest.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors">
              <div className="text-purple-400 mb-4"><Globe className="w-5 h-5" /></div>
              <h4 className="font-bold text-sm mb-2">Global Infrastructure</h4>
              <p className="text-white/60 text-xs leading-relaxed">99.9% uptime with CDN delivery worldwide.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-colors">
              <div className="text-purple-400 mb-4"><Zap className="w-5 h-5" /></div>
              <h4 className="font-bold text-sm mb-2">Real-time Processing</h4>
              <p className="text-white/60 text-xs leading-relaxed">Generate stunning cards in under 3 seconds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 md:py-24 px-6 md:px-8 max-w-9xl mx-auto">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          <div className="space-y-5">
            <div>
              <span className="inline-block px-3 py-1 border border-white/30 text-[10px] font-bold tracking-[0.25em] uppercase mb-4 text-purple-100">
                Get Started Today
              </span>
              <h2 className="text-2xl md:text-4xl font-black leading-tight mb-3">
                Ready to Create Something Beautiful?
              </h2>
            </div>
            
            <p className="text-purple-100 leading-relaxed">
              Join 50,000+ creators who use our AI to craft meaningful moments. 
              No credit card required — start free today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="group inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-6 py-3.5 text-sm font-bold rounded-xl hover:bg-purple-50 transition-colors">
                Create Your First Card
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button className="px-6 py-3.5 text-sm font-bold border border-white/30 rounded-xl hover:bg-white/10 transition-colors">
                View Templates
              </button>
            </div>
          </div>
          
          <div className="relative h-[200px] md:h-[280px] rounded-2xl overflow-hidden border border-white/20">
            <Image
              src={IMAGE_PATHS.community}
              alt="AI in action"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent" />
            {/* Floating card preview */}
            <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/95 backdrop-blur rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-900">AI Suggestion</p>
                  <p className="text-[10px] text-gray-500">"Wishing you joy & laughter..."</p>
                </div>
                <span className="text-[10px] font-bold text-purple-600">Apply</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

    </main>
  );
}