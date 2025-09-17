"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const logoRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!logoRef.current || !shineRef.current) return;

    // Create breathing animation timeline
    const breathingTl = gsap.timeline({ repeat: -1 });
    
    // Smooth breathing effect
    breathingTl.to(logoRef.current, {
      scale: 1.05,
      duration: 2,
      ease: "power2.inOut"
    }).to(logoRef.current, {
      scale: 1,
      duration: 2,
      ease: "power2.inOut"
    });

    // Shine effect animation
    const shineTl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
    shineTl.to(shineRef.current, {
      x: "100%",
      duration: 1.5,
      ease: "power2.inOut"
    });

    // Fade out animation after 3 seconds
    const fadeTl = gsap.timeline({ delay: 3 });
    fadeTl.to(logoRef.current, {
      opacity: 0,
      scale: 1.2,
      duration: 1,
      ease: "power2.inOut"
    }).to(shineRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut"
    }, "-=0.5").call(() => {
      setIsLoading(false);
    });

    return () => {
      breathingTl.kill();
      shineTl.kill();
      fadeTl.kill();
    };
  }, []);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex items-center justify-center">
      <div className="relative">
        {/* Main logo */}
        <div ref={logoRef} className="relative">
          <Image
            src="/logo/IFD LOGO.png"
            alt="IFD Logo"
            width={200}
            height={200}
            className="w-32 h-32 md:w-40 md:h-40 object-contain"
            priority
          />
          
          {/* Shine effect overlay */}
          <div 
            ref={shineRef}
            className="absolute inset-0 w-32 h-32 md:w-40 md:h-40 overflow-hidden"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
              transform: "translateX(-100%)"
            }}
          />
        </div>
        
        {/* Loading text */}
        <div className="mt-8 text-center">
          <div className="text-sm text-muted-foreground">
            Yükleniyor...
          </div>
        </div>
      </div>
    </div>
  );
}
