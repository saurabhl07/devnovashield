import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How dev.nova and NovaShield handle information shared through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0a0e27] text-white">
      <Navbar />
      <Container className="max-w-4xl pb-20 pt-32 md:pb-28">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">Legal</p>
        <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-[#7f8aa8]">Last updated: 4 December 2026</p>

        <div className="mt-10 space-y-9 text-[#a8b2d1] leading-8">
          <section>
            <h2 className="text-2xl font-bold text-white">Information we collect</h2>
            <p className="mt-3">When you contact us, we may receive your name, email address, company, phone number, and the project information you choose to provide. We also receive limited technical logs needed to operate and secure the website.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">How we use information</h2>
            <p className="mt-3">We use submitted information to respond to enquiries, assess project requirements, provide requested services, maintain website security, and meet applicable legal obligations. We do not sell personal information.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Sharing and retention</h2>
            <p className="mt-3">Information may be processed by service providers that support our hosting, communication, and business operations. We retain it only for as long as reasonably needed for the purpose collected or as required by law.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Your choices</h2>
            <p className="mt-3">You may ask us to access, correct, or delete information you have submitted, subject to applicable requirements. Email <a className="text-violet-300 underline underline-offset-4" href="mailto:contact@novashield.in">contact@novashield.in</a> to make a request.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Contact</h2>
            <p className="mt-3">dev.nova is operated by NovaShield Cybertech LLP in Wakad, Pune, India. Questions about this policy can be sent to <a className="text-violet-300 underline underline-offset-4" href="mailto:contact@novashield.in">contact@novashield.in</a>.</p>
          </section>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
