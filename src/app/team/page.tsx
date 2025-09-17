"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { Logo } from "@/components/ui/logo";

interface TeamMember {
  id: number;
  name: string;
  title: string;
  fullTitle: string;
  image: string;
  linkedin: string;
  description: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Arda Alp",
    title: "Yönetim Kurulu Başkanı",
    fullTitle: "Kurucu Başkan & Yönetim Kurulu Başkanı",
    image: "/team/arda-alp-profile.png",
    linkedin: "https://linkedin.com/in/ahmet-yilmaz",
    description: "Yenilikçi Vizyon ile İlerleyen Çağa Uyum"
  },
  {
    id: 2,
    name: "Umut Erol",
    title: "Yönetim Kurulu Başkan Yardımcısı",
    fullTitle: "Başkan Yardımcısı & Strateji Direktörü",
    image: "/team/umut-erol-profile.png",
    linkedin: "https://www.linkedin.com/in/umut-erol/",
    description: "Stratejik Planlama ve Kurumsal Gelişim"
  },
  {
    id: 3,
    name: "Ceylin Kaplan",
    title: "Genel Sekreter",
    fullTitle: "Genel Sekreter & Operasyonlardan Sorumlu Kurucu Üye",
    image: "/team/ceylin-kaplan-profile.png",
    linkedin: "https://linkedin.com/in/ceylin-kaplan/",
    description: "Operasyon Yönetimi ve Süreç Optimizasyonu"
  },
  {
    id: 4,
    name: "Ecem Özer",
    title: "Başkan Vekili",
    fullTitle: "Kurucu Üye & Başkan Vekili",
    image: "/team/ecem-ozer-profile.png",
    linkedin: "https://linkedin.com/in/ecem-özer/",
    description: "Kurumsal İletişim ve Operasyonel Planlama Stratejileri Uzmanı"
  },
  {
    id: 5,
    name: "Ömer Arslan",
    title: "Mali İşler Direktörü",
    fullTitle: "Kurucu Üye & Mali İşlerden Sorumlu Yönetim Kurulu Üyesi",
    image: "/team/omer-arslan-profile.png",
    linkedin: "https://linkedin.com/in/fatma-ozkan",
    description: "Finansal Analiz ve Risk Yönetimi"
  },
  {
    id: 6,
    name: "Emre Kaya",
    title: "Muhasip Başkan",
    fullTitle: "Muhasip Başkan & Yönetim Kurulu Üyesi",
    image: "/team/ecem-ozer-profile.png",
    linkedin: "https://linkedin.com/in/ecem-özer/",
    description: "Kurumsal İletişim ve Operasyonel Planlama Stratejileri Uzmanı"
  },
  
  {
    id: 7,
    name: "Can Sandıkcı",
    title: "Teknolojik İnovasyon Sorumlusu",
    fullTitle: "Kurucu Üye & Teknoloji Stratejilerinden Sorumlu Yönetim Kurulu Üyesi",
    image: "/team/can-sandikci-profile.png",
    linkedin: "https://linkedin.com/in/ecem-özer/",
    description: "Stratejik İnovasyon ve Teknoloji Uzmanı"
  },
  {
    id: 8,
    name: "Ilgaz Yaman",
    title: "Yönetim Kurulu Üyesi",
    fullTitle: "Yönetim Kurulu Üyesi & Kurucu Üye",
    image: "/team/ılgaz-yaman-profile.png",
    linkedin: "https://linkedin.com/in/-/",
    description: "Kurumsal İletişim ve İlişkiler Uzmanı"
  },
  {
    id: 9,
    name: "Ahmet Yiğit Usta",
    title: "Dış İlişkiler Direktörü",
    fullTitle: "Dış İlişkiler Sorumlusu",
    image: "/team/a-yigit-usta-profile.png",
    linkedin: "https://linkedin.com/in/-/",
    description: "Kurumsal İletişim ve İlişkiler Uzmanı"
  },
  {
    id: 10,
    name: "Şebboy Deren Güçlü",
    title: "Hukuk Direktörü",
    fullTitle: "Hukuki İşler Sorumlusu",
    image: "/team/sebboy-deren-güclü-profile.png",
    linkedin: "https://www.linkedin.com/in/sebboy-deren-guclu/",
    description: "Hukuk ve Dış İlişkiler Uzmanı"
  },
  {
    id: 11,
    name: "Nil Seliz Ulus",
    title: "Hukuk Direktörü",
    fullTitle: "Hukuki İşler Sorumlusu",
    image: "/team/nil-seliz-ulus-profile.png",
    linkedin: "https://www.linkedin.com/in/nilselizulus/",
    description: "Hukuk ve Dış İlişkiler Uzmanı"
  },
  {
    id: 15,
    name: "Düzgün Ali Varlı",
    title: "Denetim Kurulu Üyesi",
    fullTitle: "Denetim Kurulu Üyesi & Kurucu Üye",
    image: "/team/d-ali-varli-profile.png",
    linkedin: "https://linkedin.com/in/",
    description: "Teknoloji ve inovasyon Projeleri Lideri"
  },
  {
    id: 16,
    name: "Eren Bice",
    title: "Denetim Kurulu Üyesi",
    fullTitle: "Denetim Kurulu Üyesi & Kurucu Üye",
    image: "/team/eren-bice-profile.jpg",
    linkedin: "https://linkedin.com/in/ecem-özer/",
    description: "Stratejik İnovasyon ve Teknoloji Uzmanı"
  },
];

export default function TeamPage() {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
  const teamCardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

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

    // Animate team cards on load
    if (teamCardsRef.current) {
      const cards = teamCardsRef.current.querySelectorAll('.team-card');
      gsap.fromTo(cards, 
        { 
          opacity: 0, 
          y: 50, 
          scale: 0.9 
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1
        }
      );
    }

    // Animate CTA section
    if (ctaRef.current) {
      gsap.fromTo(ctaRef.current,
        { 
          opacity: 0, 
          y: 30 
        },
        { 
          opacity: 1, 
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.5
        }
      );
    }

    // Header animation
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
    }

    // Hero section animation
    if (heroRef.current) {
      const title = heroRef.current.querySelector('h1');
      const subtitle = heroRef.current.querySelector('p');

      if (title) {
        gsap.fromTo(title,
          { opacity: 0, y: 50, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out", delay: 0.2 }
        );
      }

      if (subtitle) {
        gsap.fromTo(subtitle,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.4 }
        );
      }
    }

    // Section title animations
    const sectionTitles = document.querySelectorAll('h2');
    sectionTitles.forEach((title, index) => {
      gsap.fromTo(title,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          ease: "power2.out", 
          delay: 0.6 + (index * 0.2) 
        }
      );
    });

    // Logo hover animation
    const logo = document.querySelector('header a[href="/"]');
    if (logo) {
      logo.addEventListener('mouseenter', () => {
        gsap.to(logo, {
          scale: 1.05,
          duration: 0.2,
          ease: "power2.out"
        });
      });

      logo.addEventListener('mouseleave', () => {
        gsap.to(logo, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out"
        });
      });
    }

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleMemberHover = (memberId: number) => {
    setHoveredMember(memberId);
    
    // GSAP animations for hover effects
    const card = document.querySelector(`[data-member-id="${memberId}"]`);
    const name = card?.querySelector('.member-name');
    const title = card?.querySelector('.member-title');
    const linkedin = card?.querySelector('.linkedin-icon');
    const description = card?.querySelector('.member-description');
    
    if (card && name && title && linkedin) {
      // Scale up the card
      gsap.to(card, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate name - make it bold and larger
      gsap.to(name, {
        fontSize: "1.5rem",
        fontWeight: "900",
        color: "#000000",
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate title - make it bold and larger
      gsap.to(title, {
        fontSize: "1.1rem",
        fontWeight: "700",
        color: "#000000",
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate LinkedIn icon
      gsap.to(linkedin, {
        scale: 1.2,
        color: "#000000",
        duration: 0.3,
        ease: "power2.out"
      });

      // Show description
      if (description) {
        gsap.to(description, {
          maxHeight: "100px",
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  };

  const handleMemberLeave = (memberId: number) => {
    setHoveredMember(null);
    
    // GSAP animations for leave effects
    const card = document.querySelector(`[data-member-id="${memberId}"]`);
    const name = card?.querySelector('.member-name');
    const title = card?.querySelector('.member-title');
    const linkedin = card?.querySelector('.linkedin-icon');
    const description = card?.querySelector('.member-description');
    
    if (card && name && title && linkedin) {
      // Scale down the card
      gsap.to(card, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate name back to normal
      gsap.to(name, {
        fontSize: "1.25rem",
        fontWeight: "600",
        color: "#374151",
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate title back to normal
      gsap.to(title, {
        fontSize: "1rem",
        fontWeight: "500",
        color: "#6B7280",
        duration: 0.3,
        ease: "power2.out"
      });

      // Animate LinkedIn icon back
      gsap.to(linkedin, {
        scale: 1,
        color: "#374151",
        duration: 0.3,
        ease: "power2.out"
      });

      // Hide description
      if (description) {
        gsap.to(description, {
          maxHeight: "0",
          opacity: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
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
                <span className="text-white font-medium">Bizi Tanıyın</span>
                <Link href="/#contact" className="text-white hover:text-gray-300 transition-colors">
                  İletişim
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/register" 
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Üye Ol
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section with Team Image */}
        <div ref={heroRef} className="relative h-96 md:h-[500px] mb-16 overflow-hidden">
          <Image
            src="/main_pic/ifd.JPG"
            alt="IFD Ekibi"
            fill
            className="object-cover object-center"
            style={{
              objectPosition: 'center 20%',
              transform: 'scale(1.2)'
            }}
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 flex items-center justify-center h-full">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                Ekibimiz
              </h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-md">
                Yenilikçi vizyonumuzu hayata geçiren, deneyimli ve tutkulu ekibimizle tanışın.
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid - Hierarchical Structure */}
        <div className="max-w-7xl mx-auto px-4">
          <div ref={teamCardsRef}>
            {/* Top Level - ID 1-8 (Yönetim Kurulu) */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-black dark:text-white text-center mb-8">
                Yönetim Kurulu
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.filter(member => member.id <= 8).map((member) => (
                  <div
                    key={member.id}
                    data-member-id={member.id}
                    className="team-card group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => handleMemberHover(member.id)}
                    onMouseLeave={() => handleMemberLeave(member.id)}
                  >
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <div className="w-28 h-28 mx-auto rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={112}
                          height={112}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* LinkedIn Icon */}
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-icon absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform duration-200"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    </div>

                    {/* Member Info */}
                    <div className="text-center">
                      <h3 className="member-name text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {member.name}
                      </h3>
                      <p className="member-title text-sm text-gray-600 dark:text-gray-400 mb-3">
                        {hoveredMember === member.id ? member.fullTitle : member.title}
                      </p>
                      
                      {/* Description (hidden by default, shown on hover) */}
                      <div className="member-description overflow-hidden" style={{ maxHeight: '0', opacity: 0 }}>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                          {member.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider Line */}
            <div className="flex justify-center mb-16">
              <div className="w-32 h-px bg-gray-300 dark:bg-gray-600"></div>
            </div>

            {/* Middle Level - ID 9-14 (Direktörler) */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-black dark:text-white text-center mb-8">
                Direktörler
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {teamMembers.filter(member => member.id >= 9 && member.id <= 14).map((member) => (
                  <div
                    key={member.id}
                    data-member-id={member.id}
                    className="team-card group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => handleMemberHover(member.id)}
                    onMouseLeave={() => handleMemberLeave(member.id)}
                  >
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* LinkedIn Icon */}
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-icon absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform duration-200"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    </div>

                    {/* Member Info */}
                    <div className="text-center">
                      <h3 className="member-name text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {member.name}
                      </h3>
                      <p className="member-title text-gray-600 dark:text-gray-400 mb-3">
                        {hoveredMember === member.id ? member.fullTitle : member.title}
                      </p>
                      
                      {/* Description (hidden by default, shown on hover) */}
                      <div className="member-description overflow-hidden" style={{ maxHeight: '0', opacity: 0 }}>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                          {member.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider Line */}
            <div className="flex justify-center mb-16">
              <div className="w-32 h-px bg-gray-300 dark:bg-gray-600"></div>
            </div>

            {/* Bottom Level - ID 15-16 (Denetim Kurulu) */}
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white text-center mb-8">
                Denetim Kurulu
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {teamMembers.filter(member => member.id >= 15 && member.id <= 16).map((member) => (
                  <div
                    key={member.id}
                    data-member-id={member.id}
                    className="team-card group relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => handleMemberHover(member.id)}
                    onMouseLeave={() => handleMemberLeave(member.id)}
                  >
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* LinkedIn Icon */}
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-icon absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform duration-200"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                    </div>

                    {/* Member Info */}
                    <div className="text-center">
                      <h3 className="member-name text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {member.name}
                      </h3>
                      <p className="member-title text-gray-600 dark:text-gray-400 mb-3">
                        {hoveredMember === member.id ? member.fullTitle : member.title}
                      </p>
                      
                      {/* Description (hidden by default, shown on hover) */}
                      <div className="member-description overflow-hidden" style={{ maxHeight: '0', opacity: 0 }}>
                        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                          {member.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div ref={ctaRef} className="text-center mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4">
            Ekibimizle Çalışmaya Hazır mısınız?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Yenilikçi projelerde birlikte çalışmak için hemen başvurun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register" 
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              Üye Ol
            </Link>
            <Link 
              href="/#contact" 
              className="border border-black text-black dark:border-white dark:text-white px-8 py-3 rounded-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors font-medium"
            >
              İletişime Geç
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © 2025 IFD. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
