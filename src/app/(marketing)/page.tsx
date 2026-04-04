import { Hero } from "@/components/sections/hero";
import { Product } from "@/components/sections/product";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ForDevelopers } from "@/components/sections/for-developers";
import { GetStarted } from "@/components/sections/get-started";
import { FAQ } from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Product />
      <HowItWorks />
      <ForDevelopers />
      <GetStarted />
      <FAQ />
    </>
  );
}
