import FadeIn from "@/components/FadeIn";
import FAQ from "@/components/sections/FAQ";
import Features from "@/components/sections/Features";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Testimonials from "@/components/sections/Testimonials";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <FadeIn>
        <Hero />
      </FadeIn>

      <FadeIn delay={0.2}>
        <Features />
      </FadeIn>

      <FadeIn delay={0.4}>
        <Products />
      </FadeIn>

      <FadeIn delay={0.2}>
        <Testimonials />
      </FadeIn>

      <FadeIn>
        <FAQ />
      </FadeIn>
    </div>
  );
};

export default HomePage;
