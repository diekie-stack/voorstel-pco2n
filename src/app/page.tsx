import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Understand } from "@/components/Understand";
import { Vision } from "@/components/Vision";
import { Scope } from "@/components/Scope";
import { Statuses } from "@/components/Statuses";
import { Phases } from "@/components/Phases";
import { Budget } from "@/components/Budget";
import { OutOfScope } from "@/components/OutOfScope";
import { Roadmap } from "@/components/Roadmap";
import { Ownership } from "@/components/Ownership";
import { Assumptions } from "@/components/Assumptions";
import { Risks } from "@/components/Risks";
import { NextSteps } from "@/components/NextSteps";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Understand />
        <Vision />
        <Scope />
        <Statuses />
        <Phases />
        <Budget />
        <OutOfScope />
        <Roadmap />
        <Ownership />
        <Assumptions />
        <Risks />
        <NextSteps />
      </main>
      <Footer />
    </>
  );
}
