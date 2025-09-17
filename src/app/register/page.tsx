"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { GraduationCap, Briefcase, Heart, Target } from "lucide-react";
import { gsap } from "gsap";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { Particles } from "@/components/ui/particles";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {

  const formRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Header animation
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Form animation
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { 
          opacity: 0, 
          y: 50, 
          scale: 0.95 
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.3
        }
      );
    }
  }, []);

  

  return (
    <div className="min-h-screen bg-background">
      {/* Particles Background */}
      <Particles />
      
      {/* Header */}
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Logo size="md" />
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Ana Sayfa
              </Link>
              <Link href="/#about" className="text-foreground hover:text-primary transition-colors">
                Hakkımızda
              </Link>
              <Link href="/#services" className="text-foreground hover:text-primary transition-colors">
                Hizmetler
              </Link>
              <Link href="/team" className="text-foreground hover:text-primary transition-colors">
                Bizi Tanıyın
              </Link>
              <span className="text-primary font-medium">Üye Ol</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            Üyelik Başvurusu
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            <span className="gradient-text-primary">Üye Olun</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light mb-8">
            İktisadi Fikirler Derneği'ne katılın ve ekonomi-finans dünyasında fark yaratın
          </p>
          
          {/* Benefits Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
            <Card className="border-0 shadow-lg bg-white/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Eğitim Fırsatları</h3>
                <p className="text-sm text-muted-foreground">Özel seminerler ve workshop'lara katılın</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Kariyer Gelişimi</h3>
                <p className="text-sm text-muted-foreground">Sektör profesyonelleriyle tanışın</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Ağ Oluşturma</h3>
                <p className="text-sm text-muted-foreground">Değerli bağlantılar kurun</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Registration Form (Google Forms Embed) */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4">
          <div ref={formRef}>
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-3xl font-bold text-foreground">
                  Üyelik Başvuru Formu
                </CardTitle>
                <CardDescription className="text-lg text-muted-foreground">
                  Google Formu üzerinden başvurunuzu tamamlayın
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full">
                  <div className="w-full h-[80vh] rounded-xl overflow-hidden bg-white dark:bg-gray-900 border border-border">
                    <iframe 
                      src="https://docs.google.com/forms/d/e/1FAIpQLSdHx9GZBihxADDD9Q7Kc_ZWqyYWjkGWvDfyHdQvsqJL1meuew/viewform?embedded=true"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      marginHeight={0}
                      marginWidth={0}
                      className="w-full h-full"
                      title="IFD Üyelik Başvuru Formu"
                    >Yükleniyor…</iframe>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
