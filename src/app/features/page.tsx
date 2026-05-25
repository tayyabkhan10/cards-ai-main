// app/features/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { 
  Wand2, Palette, Layers, Download, Sparkles, 
  Zap, Image as ImageIcon, Share2, Moon, Sun 
} from "lucide-react";




interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

interface TemplateCategory {
  name: string;
  count: number;
  image: string;
}

const FEATURES_AI_GENERATE: Feature[] = [
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Smart Prompt Engine",
    description: "Describe your vision in natural language. Our AI interprets context, emotion, and style to generate perfect cards.",
    color: "from-purple-500 to-indigo-600",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Instant Generation",
    description: "Get multiple design variations in seconds. No waiting, no complex settings—just beautiful results.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: <ImageIcon className="w-6 h-6" />,
    title: "AI Image Enhancement",
    description: "Upload photos and let our AI automatically adjust lighting, remove backgrounds, and apply artistic filters.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: <Share2 className="w-6 h-6" />,
    title: "One-Click Sharing",
    description: "Export directly to social media, email, or download in multiple formats (PNG, PDF, JPG).",
    color: "from-orange-500 to-amber-600",
  },
];

const FEATURES_TEMPLATES: Feature[] = [
  {
    icon: <Palette className="w-6 h-6" />,
    title: "500+ Premium Templates",
    description: "Professionally designed templates for birthdays, weddings, holidays, business, and every occasion.",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Drag & Drop Editor",
    description: "Customize any template with our intuitive editor. Change colors, fonts, images, and layout effortlessly.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: <Wand2 className="w-6 h-6" />,
    title: "AI Style Suggestions",
    description: "Get intelligent recommendations for color palettes, typography, and layouts based on your content.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: <Download className="w-6 h-6" />,
    title: "Print-Ready Exports",
    description: "Download high-resolution files optimized for professional printing or digital sharing.",
    color: "from-teal-500 to-emerald-600",
  },
];

const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  { name: "Birthdays", count: 120, image: "/img1.svg" },
  { name: "Weddings", count: 85, image: "/img2.svg" },
  { name: "Holidays", count: 95, image: "/img1.svg" },
  { name: "Business", count: 60, image: "/img2.svg" },
  { name: "Thank You", count: 75, image: "/img1.svg" },
  { name: "Invitations", count: 90, image: "/img2.svg" },
];

// ============================================================================
// UTILITY COMPONENTS
// ============================================================================

function SectionHeading({ 
  title, 
  subtitle, 
  align = "left" 
}: { 
  title: string; 
  subtitle?: string; 
  align?: "left" | "center"; 
}) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : ""}`}>
      {subtitle && (
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-purple-600 dark:text-purple-400 mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-5`}>
        {feature.icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
        {feature.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

// MAIN COMPONENT

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">

      {/* Theme Toggle (Fixed Position) */}
      
      {/* HERO SECTION - Two Main Options */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-9xl mx-auto">
          <SectionHeading 
            title="Two Powerful Ways to Create" 
            subtitle="Choose Your Style"
            align="center"
          />
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12">
            
            {/* Option 1: Generate with AI */}
            <div className="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 border-transparent hover:border-purple-500 dark:hover:border-purple-400 transition-all cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white mb-6">
                  <Sparkles className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Generate with AI
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Just describe what you want. Our advanced AI creates unique, professional cards tailored to your message and occasion.
                </p>
                
                <ul className="space-y-2 mb-8">
                  {[
                    "Natural language prompts",
                    "Multiple style variations",
                    "Smart image enhancement",
                    "Instant results"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="/dashboard"><button className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                  Try AI Generator →
                </button></a>
                
              </div>
            </div>

            {/* Option 2: AI Template Design */}
            <div className="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 border-2 border-transparent hover:border-indigo-500 dark:hover:border-indigo-400 transition-all cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white mb-6">
                  <Palette className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  AI Template Design
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Start with professionally designed templates. Our AI helps you customize colors, fonts, and layouts effortlessly.
                </p>
                
                <ul className="space-y-2 mb-8">
                  {[
                    "500+ premium templates",
                    "Drag & drop editor",
                    "AI style suggestions",
                    "Print-ready exports"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="/dashboard"> <button className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-3 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                  Browse Templates →
                </button></a>
               
              </div>
            </div>

          </div>
        </div>
      </section>

      {/*   
          SECTION 2: AI Generation Features
          */}
      <section className="py-20 px-6 bg-white dark:bg-gray-800">
        <div className="max-w-9xl mx-auto">
          <SectionHeading 
            title="AI-Powered Generation" 
            subtitle="Create Anything"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES_AI_GENERATE.map((feature, idx) => (
              <FeatureCard key={idx} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* 
          SECTION 3: Template Library
           */}
      {/* <section className="py-20 px-6">
        <div className="max-w-9xl mx-auto">
          <SectionHeading 
            title="Template Library" 
            subtitle="Start with Perfection"
            align="center"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
            {TEMPLATE_CATEGORIES.map((category, idx) => (
              <div 
                key={idx}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-700 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl opacity-20">🎨</span>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h4 className="text-white font-bold text-sm">{category.name}</h4>
                  <p className="text-white/70 text-xs">{category.count} templates</p>
                </div>
                
                <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 transition-colors" />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              View All Templates
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </section> */}

      {/* 
          SECTION 4: Template Editor Features
        */}
      <section className="py-20 px-6 bg-white dark:bg-gray-800">
        <div className="max-w-9xl mx-auto">
          <SectionHeading 
            title="Powerful Editor" 
            subtitle="Customize Everything"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES_TEMPLATES.map((feature, idx) => (
              <FeatureCard key={idx} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          SECTION 5: Export & Share Options
          ================================================================== */}
      {/* <section className="py-20 px-6">
        <div className="max-w-9xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <SectionHeading 
                title="Export Your Way" 
                subtitle="Share Anywhere"
              />
              
              <div className="space-y-6 mt-8">
                {[
                  {
                    title: "Digital Sharing",
                    desc: "Send directly via email, WhatsApp, or social media with one click.",
                    icon: <Share2 className="w-5 h-5" />,
                  },
                  {
                    title: "High-Res Downloads",
                    desc: "Export in PNG, JPG, or PDF formats optimized for any use case.",
                    icon: <Download className="w-5 h-5" />,
                  },
                  {
                    title: "Print Ready",
                    desc: "CMYK color profile and bleed margins for professional printing.",
                    icon: <ImageIcon className="w-5 h-5" />,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-1">
                <div className="bg-white dark:bg-gray-900 rounded-[22px] p-6">
                  <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <Sparkles className="w-12 h-12 text-purple-500 mx-auto mb-3" />
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Preview your card design here
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300">
                        PNG
                      </button>
                      <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300">
                        PDF
                      </button>
                      <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300">
                        JPG
                      </button>
                    </div>
                    <button className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section> */}

      {/* 
          CTA SECTION
      */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-700 dark:text-purple-300 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Start Creating Today
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
            Ready to Create Beautiful Cards?
          </h2>
          
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of users who create stunning cards in minutes. No design skills required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              View Pricing
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}