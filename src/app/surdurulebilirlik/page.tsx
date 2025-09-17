"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "@/components/ui/logo";
import CityGrid from "@/components/ui/city-grid";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SustainabilityPage() {
  const headerRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Header scroll animation
    const handleScroll = () => {
      if (headerRef.current && heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight;
        const scrollY = window.scrollY;
        
        if (scrollY > heroHeight * 0.3) {
          // Show header with background
          gsap.to(headerRef.current, {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            duration: 0.3,
            ease: "power2.out"
          });
          
          // Change text colors to dark
          const navLinks = headerRef.current.querySelectorAll('nav a, nav span');
          const logoText = headerRef.current.querySelector('.text-xl');
          gsap.to(navLinks, {
            color: '#374151',
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(logoText, {
            color: '#000000',
            duration: 0.3,
            ease: "power2.out"
          });
        } else {
          // Make header transparent
          gsap.to(headerRef.current, {
            backgroundColor: 'rgba(255, 255, 255, 0)',
            backdropFilter: 'blur(0px)',
            duration: 0.3,
            ease: "power2.out"
          });
          
          // Change text colors to white
          const navLinks = headerRef.current.querySelectorAll('nav a, nav span');
          const logoText = headerRef.current.querySelector('.text-xl');
          gsap.to(navLinks, {
            color: '#ffffff',
            duration: 0.3,
            ease: "power2.out"
          });
          gsap.to(logoText, {
            color: '#ffffff',
            duration: 0.3,
            ease: "power2.out"
          });
        }
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial call to set correct state
    handleScroll();

    // Hero text fade out animation
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
      gsap.to(heroText, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "center top",
          scrub: 1,
        }
      });
    }

    // Content animations
    if (contentRef.current) {
      const sections = contentRef.current.querySelectorAll('.content-section');
      sections.forEach((section, index) => {
        gsap.fromTo(section,
          { 
            opacity: 0, 
            y: 50 
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header Navigation */}
      <header ref={headerRef} className="bg-transparent border-b border-transparent sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2 hover:scale-105 transition-transform duration-200">
                <Logo className="h-8 w-8" />
                <span className="text-xl font-bold text-white">IFD</span>
              </Link>
              <nav className="hidden md:flex space-x-8">
                <Link href="/" className="text-white hover:text-gray-300 transition-colors">
                  Ana Sayfa
                </Link>
                <Link href="/#services" className="text-white hover:text-gray-300 transition-colors">
                  Etki Alanı
                </Link>
                <Link href="/team" className="text-white hover:text-gray-300 transition-colors">
                  Bizi Tanıyın
                </Link>
                <span className="text-white font-medium flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Sürdürülebilirlik
                </span>
                <Link href="/#contact" className="text-white hover:text-gray-300 transition-colors">
                  İletişim
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/register" 
                className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Üye Ol
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with City Grid */}
      <div ref={heroRef} className="relative h-screen">
        <CityGrid />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 flex items-center justify-center z-10 hero-text">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
              Sürdürülebilirlik
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-md">
              Geleceğimiz için sürdürülebilir çözümler geliştiriyoruz
            </p>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div ref={contentRef} className="py-24 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Vision Section */}
          <section className="content-section mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Vizyon 2030
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Sürdürülebilir kalkınma hedeflerimiz doğrultusunda geleceği şekillendiriyoruz
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-gray-800 border border-gray-700">
                <div className="w-16 h-16 bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Çevresel Sürdürülebilirlik</h3>
                <p className="text-gray-300">
                  Doğal kaynakların korunması ve çevre dostu teknolojilerin geliştirilmesi
                </p>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-gray-800 border border-gray-700">
                <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Sosyal Sorumluluk</h3>
                <p className="text-gray-300">
                  Toplumsal refahın artırılması ve eşitlikçi kalkınma modelleri
                </p>
              </div>
              
              <div className="text-center p-8 rounded-2xl bg-gray-800 border border-gray-700">
                <div className="w-16 h-16 bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Ekonomik İnovasyon</h3>
                <p className="text-gray-300">
                  Sürdürülebilir ekonomik büyüme ve yenilikçi finansal çözümler
                </p>
              </div>
            </div>
          </section>

          {/* Goals Section */}
          <section className="content-section mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Sürdürülebilir Kalkınma Hedefleri
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Birleşmiş Milletler Sürdürülebilir Kalkınma Hedefleri doğrultusunda çalışıyoruz
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { number: "1", title: "Yoksulluğa Son", color: "bg-red-500" },
                { number: "7", title: "Erişilebilir ve Temiz Enerji", color: "bg-yellow-500" },
                { number: "8", title: "İnsana Yakışır İş ve Ekonomik Büyüme", color: "bg-red-600" },
                { number: "13", title: "İklim Eylemi", color: "bg-green-600" },
                { number: "15", title: "Karasal Yaşam", color: "bg-green-500" },
                { number: "16", title: "Barış ve Adalet", color: "bg-blue-600" },
                { number: "17", title: "Hedefler için Ortaklıklar", color: "bg-blue-500" },
                { number: "4", title: "Nitelikli Eğitim", color: "bg-red-500" }
              ].map((goal, index) => (
                <div key={index} className="text-center p-6 rounded-xl bg-gray-800 border border-gray-700 hover:shadow-lg transition-shadow">
                  <div className={`w-12 h-12 ${goal.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-white font-bold text-lg">{goal.number}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white">{goal.title}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Impact Section */}
          <section className="content-section">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Etkimiz
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Sürdürülebilirlik projelerimizin dünya çapındaki etkisi
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                <div className="text-gray-300">Sürdürülebilir Proje</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">25</div>
                <div className="text-gray-300">Ülke</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">1000+</div>
                <div className="text-gray-300">Etkilenen Topluluk</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">%95</div>
                <div className="text-gray-300">Başarı Oranı</div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-16 border-t border-gray-700">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <p>&copy; 2025 IFD. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
