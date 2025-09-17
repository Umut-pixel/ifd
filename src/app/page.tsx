"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { Particles } from "@/components/ui/particles";
import { LoadingScreen } from "@/components/ui/loading";
import { MapPin } from "lucide-react";
import emailjs from '@emailjs/browser';
import CountUp from "@/components/ui/CountUp";


if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const joinRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const messageTextRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLElement>(null);

  // Contact form state
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
  }>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init({ publicKey: "NrVp31Oz4r_MunRnm" });
    
    // Ensure hero section is in view on load
    if (heroRef.current && typeof window !== 'undefined') {
      // Allow first paint before scrolling to hero, then ensure KPIs in view triggers
      setTimeout(() => {
        heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }

    // Header animation
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Hero section timeline with Apple-style animations
    const heroTl = gsap.timeline();
    
    // Title animation - rise up and fade in
    heroTl.fromTo(
      titleRef.current,
      { 
        opacity: 0, 
        y: 100, 
        scale: 0.95,
        rotationX: 15 
      },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        rotationX: 0,
        duration: 1.2, 
        ease: "power3.out",
        delay: 0.2
      }
    );

 
    heroTl.fromTo(
      subtitleRef.current,
      { 
        opacity: 0, 
        y: 60,
        scale: 0.9
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out"
      },
      "-=0.8"
    );

    // CTA button animation
    heroTl.fromTo(
      ctaRef.current,
      { 
        opacity: 0, 
        y: 40,
        scale: 0.8
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)"
      },
      "-=0.6"
    );

    // Gradient breathing animation
    gsap.to(gradientRef.current, {
      scale: 1.05,
      duration: 4,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
    });

    // Scroll-triggered animations for sections
    const sections = [aboutRef.current, contactRef.current];
    
    sections.forEach((section, index) => {
      if (section) {
        // Section container animation
        gsap.fromTo(
          section,
          { 
            opacity: 0, 
            y: 80,
            scale: 0.95
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Animate children with stagger
        const children = section.querySelectorAll('.animate-on-scroll');
        gsap.fromTo(
          children,
          { 
            opacity: 0, 
            y: 60,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    // Üye Ol section slide animation
    if (joinRef.current) {
      ScrollTrigger.create({
        trigger: joinRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          // Show Üye Olun button in navigation
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          
          if (joinNavButton) {
            gsap.to(joinNavButton, {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "power2.out",
              delay: 0.2
            });
          }
        },
        onLeave: () => {
          // Hide Üye Olun button in navigation
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          
          if (joinNavButton) {
            gsap.to(joinNavButton, {
              x: 20,
              opacity: 0,
              duration: 1,
              ease: "power2.out",
              delay: 0.1
            });
          }
        },
        onEnterBack: () => {
          // Hide Üye Olun button in navigation
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          
          if (joinNavButton) {
            gsap.to(joinNavButton, {
              x: 20,
              opacity: 0,
              duration: 1,
              ease: "power2.out",
              delay: 0.1
            });
          }
        },
        onLeaveBack: () => {
          // Show Üye Olun button in navigation
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          
          if (joinNavButton) {
            gsap.to(joinNavButton, {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "power2.out",
              delay: 0.2
            });
          }
        }
      });
    }

    // Hero section trigger to hide Üye Olun button when scrolling back to hero
    if (heroRef.current) {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top 90%",
        end: "bottom 10%",
        onEnter: () => {
          // Hide Üye Olun button when entering hero section
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          if (joinNavButton) {
            gsap.to(joinNavButton, {
              x: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out"
            });
          }
        },
        onLeave: () => {
          // Show Üye Olun button when leaving hero section (if we're past the Üye Ol section)
          const joinNavButton = headerRef.current?.querySelector('.nav-join');
          if (joinNavButton && window.scrollY > (joinRef.current?.offsetTop || 0)) {
            gsap.to(joinNavButton, {
              x: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power2.out"
            });
          }
        }
      });
    }

    // Başkandan Mesaj section animations
    if (messageRef.current) {
      ScrollTrigger.create({
        trigger: messageRef.current,
        start: "top 80%",
        onEnter: () => {
          const title = messageRef.current?.querySelector('h2');
          const badge = messageRef.current?.querySelector('.animate-on-scroll');
          const image = messageRef.current?.querySelector('img');
          const text = messageRef.current?.querySelector('.space-y-6');
          const quoteMarks = messageRef.current?.querySelectorAll('.absolute');

          // Animate title
          if (title) {
            gsap.fromTo(title,
              { opacity: 0, y: 50, scale: 0.9 },
              { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
            );
          }

          // Animate badge
          if (badge) {
            gsap.fromTo(badge,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.2 }
            );
          }

          // Animate image
          if (image) {
            gsap.fromTo(image.parentElement,
              { opacity: 0, scale: 0.8, rotation: -5 },
              { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "back.out(1.7)", delay: 0.4 }
            );
          }

          // Animate text content
          if (text) {
            gsap.fromTo(text,
              { opacity: 0, x: 50 },
              { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", delay: 0.6 }
            );
          }

          // Animate quote marks
          if (quoteMarks) {
            gsap.fromTo(quoteMarks,
              { opacity: 0, scale: 0.5 },
              { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.8, stagger: 0.1 }
            );
          }
        }
      });
    }

    // Message section text animation
    if (messageTextRef.current) {
      gsap.fromTo(
        messageTextRef.current.querySelectorAll('p'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: {
            trigger: messageTextRef.current,
            start: 'top 80%'
          }
        }
      );
    }

    // Services cards scroll-in animation
    if (servicesRef.current) {
      const elements = servicesRef.current.querySelectorAll('.animate-on-scroll');
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }


    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Contact form handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // First try server-side email via API route
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || 'Failed to send via API');
      }

      // Reset form on success
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitStatus('success');
      setTimeout(() => setSubmitStatus('idle'), 3000);

    } catch (apiError) {
      // Fallback: EmailJS then mailto
      try {
        const templateParams = {
          to_email: 'umuteroltr097@gmail.com',
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          message: formData.message,
          subject: 'IFD İletişim Formu - Yeni Mesaj',
          reply_to: formData.email,
          to_name: 'IFD'
        };
        await emailjs.send('service_zc5zddw', 'template_kfl6rf2', templateParams);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setSubmitStatus('success');
        setTimeout(() => setSubmitStatus('idle'), 3000);
      } catch (sendError) {
        const subject = encodeURIComponent('IFD İletişim Formu - Yeni Mesaj');
        const body = encodeURIComponent(
          `Ad: ${formData.name}\nE-posta: ${formData.email}\nTelefon: ${formData.phone}\n\nMesaj:\n${formData.message}`
        );
        window.open(`mailto:umuteroltr097@gmail.com?subject=${subject}&body=${body}`);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 3000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="min-h-screen bg-background">
      {/* Loading Screen */}
      <LoadingScreen />
      
      {/* Particles Background */}
      <Particles />
      
      {/* Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" onClick={() => scrollToSection('hero')} />
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('about')}
                className="nav-about text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                Hakkımızda
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="nav-services text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                Hizmetler
              </button>
              <a 
                href="/team"
                className="nav-team text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                Bizi Tanıyın
              </a>
              <a 
                href="/surdurulebilirlik"
                className="nav-sustainability text-foreground hover:text-primary transition-colors cursor-pointer flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                Sürdürülebilirlik
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="nav-contact text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                İletişim
              </button>
              <Link 
                href="/register"
                className="nav-join text-foreground hover:text-primary transition-colors cursor-pointer opacity-0 transform translate-x-20"
              >
                Üye Olun
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Creative Background with Geometric Shapes */}
        <div className="absolute inset-0">
          {/* Static Gradient Background */}
          <div 
            ref={gradientRef}
            className="absolute inset-0 opacity-10"
            style={{
              background: "linear-gradient(135deg, #0f172a, #1e293b, #334155, #475569)",
            }}
          />
          
          {/* Static Geometric Shapes */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-40 left-20 w-20 h-20 bg-accent/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-28 h-28 bg-primary/5 rounded-full blur-xl"></div>
          
          {/* Dot Grid Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(156, 163, 175, 0.4) 1.5px, transparent 0)`,
              backgroundSize: '30px 30px'
            }}></div>
          </div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Trust Indicators */}
          <div className="mb-6">
            <Badge variant="secondary" className="mb-3 text-xs font-medium">
              Gençlik ve İktisat Merkezli Çalışmalar
            </Badge>
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span> Veri Temelli Çözümler</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span> İktisadi ve Finansal Analizler</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Hak Temelli Çalışmalar</span>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-foreground">İnnovatif Düşünceler ile </span>
            <br />
            <span className="gradient-text">
              Geleceği Tasarlıyoruz
            </span>
          </h1>
          
          {/* Supporting Text */}
          <p ref={subtitleRef} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-light">
            Gençlik ve İktisat Merkezli çalışmalarımızla yeni bir yaklaşım getiriyoruz.
          </p>
          
          {/* Call to Action Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
            
            <Link href="/register">
              <Button 
                size="lg" 
                className=" btn-gradient text-base px-6 py-4 h-auto "
              >
                Üye Ol
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-base px-6 py-4 h-auto border-2">
              Projelerimizi İncele
            </Button>
          </div>

          {/* KPI Counters */}
          <div className="flex justify-center" id="kpis">
  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl">
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-foreground">
        <CountUp from={0} to={50} duration={1.4} className="count-up-text" />+
      </div>
      <p className="text-sm text-muted-foreground mt-1">Aktif Üye Hedefi</p>
    </div>
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-foreground">
        <CountUp from={0} to={25} duration={1.4} className="count-up-text" />+
      </div>
      <p className="text-sm text-muted-foreground mt-1">Yıllık Etkinlik</p>
    </div>
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-foreground">
        <CountUp from={0} to={10} duration={1.4} className="count-up-text" />+
      </div>
      <p className="text-sm text-muted-foreground mt-1">Akademik Yayın</p>
    </div>
  </div>
</div>
          
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-24 bg-background/50 relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-20 animate-on-scroll">
            <Badge variant="secondary" className="mb-4 text-sm font-medium">
              Hakkımızda
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Bizi Tanıyın
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light">
              Gençlik ve İktisat merkezli çalışmalarımızla, gençlerin ekonomik ve finansal konularında bilgi ve deneyim kazanmalarını sağlıyoruz.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-on-scroll">
              <h3 className="text-3xl font-bold text-foreground">
                Neden IFD?
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Geleceğe Dönük Planlar</h4>
                    <p className="text-muted-foreground">"Gerektiğinde vatan için bir tek fert gibi yekpare azim ve karar ile çalışmasını bilen bir millet elbette büyük bir geleceğe 
                      layık ve aday olan bir millettir.." şiarıyla hareket ediyoruz.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Hızlı Çözümler</h4>
                    <p className="text-muted-foreground">Mevcut problemlere inovatif ve teknolojik yaklaşımlarla çözümler sunuyoruz. Yeni fikirleri ve yaklaşımları sürekli geliştiriyoruz.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Geniş Ekibimiz</h4>
                    <p className="text-muted-foreground">Genç ve Güçlü ekibimiz ile parlak gelecekleri planlıyoruz.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-on-scroll">
              <Card className="glass border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">Başarı Hikayeleri</h3>
                    <p className="text-muted-foreground text-lg">
                      Yazılmayı bekleyen hikayeleri gerçekleştirmek için çalışıyoruz!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Başkandan Mesaj Section */}
      <section ref={messageRef} className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <Badge variant="secondary" className="mb-4 text-sm font-medium">
              Ekibimizden Mesaj
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Bir Düşünce Hareketi
            </h2>
          </div>
          
          <div className="animate-on-scroll">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-white/60 dark:bg-[#0a0a0a]/60 backdrop-blur-lg shadow-xl">
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{background: 'radial-gradient(circle at 20% 20%, rgba(77,124,15,0.25), transparent 40%), radial-gradient(circle at 80% 30%, rgba(26,46,5,0.25), transparent 35%)'}}></div>
              <div className="p-8 md:p-14">
                <div className="relative" ref={messageTextRef}>
                  <div className="absolute -top-10 -left-4 text-7xl text-primary/20 font-serif font-bold">"</div>
                  <div className="space-y-5 text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
                    <p>
                      İktisadi Fikirler Derneği, bir tabeladan ya da resmî bir oluşumdan öte; bir fikir, bir ideal ve bir inanç üzerine kuruldu. Bizler, 13 kararlı genç olarak sadece bir dernek değil; ekonomiye, bilime ve geleceğe yön verecek bir düşünce hareketi başlattık.
                    </p>
                    <p>
                      Amacımız, fikirlerin özgürce konuşulduğu, gençlerin söz sahibi olduğu ve bilimin yol gösterdiği bir alan yaratmaktır. Biz, bugün attığımız adımların yarın bu ülkenin genç ekonomistlerine, girişimcilerine ve araştırmacılarına ışık tutacağına inanıyoruz.
                    </p>
                    <p>
                      İktisadi Fikirler Derneği; bir kulüp değil, bir dava; bir resmiyet değil, bir ruhtur. Burada paylaşan, tartışan, üreten ve büyüyen bir gençlik var. Biz, geleceğe umutla bakıyor ve biliyoruz ki birlikte yükseldiğimizde daha güçlü olacağız.
                    </p>
                    <p>
                      Herkesi bu fikrin bir parçası olmaya, düşünmeye ve üretmeye davet ediyoruz. Çünkü biz, yarının fikirlerini bugünden kuran bir nesiliz.
                    </p>
                  </div>
                  <div className="absolute -bottom-8 -right-4 text-7xl text-primary/20 font-serif font-bold">"</div>
                </div>
                <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-foreground">İktisadi Fikirler Derneği</h4>
                    <p className="text-primary font-medium">Yeni Nesil Düşünce Ekosistemi</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                    <span className="text-sm text-muted-foreground">Sorumluluk • Bilim • Gelecek</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" ref={servicesRef} className="py-24 bg-gradient-bg relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-20 animate-on-scroll">

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              İlkelerimiz
            </h2>
            
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="rounded-3xl shadow-2xl border border-border overflow-hidden bg-white dark:bg-[#0a0a0a] animate-on-scroll">
              <div className="p-6 pb-4">
                <div className="flex justify-between items-center mb-6">
                  <span className="bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">
                    İlericilik
                  </span>
                  <div className="flex items-center">
                    <span className="bg-zinc-900 text-white px-3 py-2 rounded-l-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">IFD</span>
                    <span className="bg-zinc-200 text-zinc-800 px-3 py-2 rounded-r-full text-sm font-medium dark:bg-zinc-800 dark:text-zinc-100">2025</span>
                  </div>
                </div>
                <h3 className="text-2xl font-light text-foreground mb-3 leading-tight">Geleceğe Yürüyen Adımlar</h3>
                <p className="text-muted-foreground">Sürekli ilerleyen, geleceğe dönük planlarımızla derneğimizin geleceğini planlıyoruz.</p>
              </div>
              <div className="relative">
                <div className="h-48 bg-cover bg-center rounded-t-3xl mx-6 mb-6 relative overflow-hidden" style={{backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.08), rgba(0,0,0,0.2)), url(/cards/happy.jpg)`}}>
                  <div className="absolute bottom-4 left-4 flex items-center text-white">
                    <MapPin size={16} className="mr-2" />
                    <div>
                      <div className="font-medium text-xs">İzmir</div>
                      <div className="text-[10px] opacity-90">Türkiye</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-3xl shadow-2xl border border-border overflow-hidden bg-white dark:bg-[#0a0a0a] animate-on-scroll">
              <div className="p-6 pb-4">
                <div className="flex justify-between items-center mb-6">
                  <span className="bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">
                    Finansal Kalkınma
                  </span>
                  <div className="flex items-center">
                    <span className="bg-zinc-900 text-white px-3 py-2 rounded-l-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">IFD</span>
                    <span className="bg-zinc-200 text-zinc-800 px-3 py-2 rounded-r-full text-sm font-medium dark:bg-zinc-800 dark:text-zinc-100">2025</span>
                  </div>
                </div>
                <h3 className="text-2xl font-light text-foreground mb-3 leading-tight">Sürdürülebilir Büyüme</h3>
                <p className="text-muted-foreground">İktisadi ve finansal analizlerimizle, şehrimizin ve ülkemizin geleceğine katkı sağlıyoruz.</p>
              </div>
              <div className="relative">
                <div className="h-48 bg-cover bg-center rounded-t-3xl mx-6 mb-6 relative overflow-hidden" style={{backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.08), rgba(0,0,0,0.2)), url(/cards/forest.jpg)`}}>
                  <div className="absolute bottom-4 left-4 flex items-center text-white">
                    <MapPin size={16} className="mr-2" />
                    <div>
                      <div className="font-medium text-xs">Türkiye</div>
                      <div className="text-[10px] opacity-90">Ulusal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-3xl shadow-2xl border border-border overflow-hidden bg-white dark:bg-[#0a0a0a] animate-on-scroll">
              <div className="p-6 pb-4">
                <div className="flex justify-between items-center mb-6">
                  <span className="bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">
                    Hak Temelli Çalışmalar
                  </span>
                  <div className="flex items-center">
                    <span className="bg-zinc-900 text-white px-3 py-2 rounded-l-full text-sm font-medium dark:bg-zinc-100 dark:text-zinc-900">IFD</span>
                    <span className="bg-zinc-200 text-zinc-800 px-3 py-2 rounded-r-full text-sm font-medium dark:bg-zinc-800 dark:text-zinc-100">2025</span>
                  </div>
                </div>
                <h3 className="text-2xl font-light text-foreground mb-3 leading-tight">Gençlik ve Hak</h3>
                <p className="text-muted-foreground">Gençlerin ekonomik ve finansal konularda bilgi ve deneyim kazanmalarını destekliyoruz.</p>
              </div>
              <div className="relative">
                <div className="h-48 bg-cover bg-center rounded-t-3xl mx-6 mb-6 relative overflow-hidden" style={{backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.08), rgba(0,0,0,0.2)), url(/cards/youth.jpg)`}}>
                  <div className="absolute bottom-4 left-4 flex items-center text-white">
                    <MapPin size={16} className="mr-2" />
                    <div>
                      <div className="font-medium text-xs">Gençlik</div>
                      <div className="text-[10px] opacity-90">Toplumsal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Üye Ol Section */}
      <section ref={joinRef} className="py-24 bg-gradient-bg relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-20 animate-on-scroll">
            <Badge variant="secondary" className="mb-4 text-sm font-medium">
              Üyelik
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              <span className="gradient-text-bw">Üye Olun</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light">
              İktisadi Fikirler Derneği'ne katılın ve ekonomi-finans dünyasında fark yaratın
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-on-scroll">
              <h3 className="text-3xl font-bold text-foreground">
                Neden Üye Olmalısınız?
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Ağ Oluşturma</h4>
                    <p className="text-muted-foreground">Sektör profesyonelleriyle tanışın ve değerli bağlantılar kurun</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Eğitim Fırsatları</h4>
                    <p className="text-muted-foreground">Özel seminerler, workshop'lar ve eğitim programlarına katılın</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">Kariyer Gelişimi</h4>
                    <p className="text-muted-foreground">Kariyerinizi geliştirin ve yeni fırsatlar keşfedin</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-on-scroll">
              <Card className="glass border-0 shadow-2xl overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">Hemen Üye Olun</h3>
                    <p className="text-muted-foreground text-lg mb-6">
                      Derneğimize katılarak ekonomi ve finans dünyasının genç dönüşümünde aktif rol alın
                    </p>
                    <Link href="/register">
                      <Button 
                        size="lg" 
                        className="btn-gradient text-lg px-8 py-6 h-auto"
                      >
                        Üye Ol
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="py-24 bg-gradient-bg relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-20 animate-on-scroll">
            <Badge variant="secondary" className="mb-4 text-sm font-medium">
              İletişim
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Bize Ulaşın
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light">
              Projenizi konuşalım ve size özel çözümler geliştirelim
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8 animate-on-scroll">
              <Card className="glass border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    Projenizi Konuşalım!
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Ekonomi ve finans alanındaki projenizi dinleyelim, en uygun partnerliği yaratalım!
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">E-posta</p>
                     <a href="mailto:info@ifd.com.tr"> <p className="text-muted-foreground">info@ifd.com.tr</p> </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Adres</p>
                      <a href="https://maps.app.goo.gl/1234567890" target="_blank" rel="noopener noreferrer"> <p className="text-muted-foreground">İzmir, Türkiye</p> </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="animate-on-scroll">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    Mesaj Gönderin
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Ad Soyad
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleInputChange}
                        placeholder="Adınız ve soyadınız"
                        className="h-12"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        E-posta
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email || ''}
                        onChange={handleInputChange}
                        placeholder="ornek@email.com"
                        className="h-12"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Telefon
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone || ''}
                        onChange={handleInputChange}
                        placeholder="+90 (5XX) XXX XX XX"
                        className="h-12"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mesajınız
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message || ''}
                        onChange={handleInputChange}
                        placeholder="Projeniz hakkında bilgi verin..."
                        className="min-h-[120px] resize-none"
                        required
                      />
                    </div>
                    
                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-800 text-sm">
                          ✓ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.
                        </p>
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800 text-sm">
                          ✗ Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.
                        </p>
                      </div>
                    )}
                    
                    <Button 
                      type="submit" 
                      className="w-full btn-gradient h-12 text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card text-card-foreground py-16 border-t relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Image
                src="/logo/IFD LOGO.png"
                alt="IFD Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hizmetler</h4>
              <ul className="space-y-2 text-muted-foreground">
                <a href="#event"> <li>Etkinliklerimiz</li> </a>
                <a href="#sustainability"><li>Sürdürülebilirlik</li></a>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Dernek</h4>
              <ul className="space-y-2 text-muted-foreground">
                <a href="#about"><li>Hakkımızda</li></a>
                <a href="/team"> <li>Ekibimiz</li> </a>
                <a href="#contact"> <li>İletişim</li> </a>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Sosyal Medya</h4>
              <div className="flex space-x-4">
                
                <a href="https://www.instagram.com/iktisadifikirler/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm-5 3.5a5.5 5.5 0 110 11 5.5 5.5 0 010-11zm0 2a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM18 6.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 IFD. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
