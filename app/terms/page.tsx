import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the dev.nova website and enquiries about our services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0a0e27] text-white">
      <Navbar />
      <Container className="max-w-4xl pb-20 pt-32 md:pb-28">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">Legal</p>
        <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-sm text-[#7f8aa8]">Last updated: 4 December 2026</p>

        <div className="mt-10 space-y-9 text-[#a8b2d1] leading-8">
          <section>
            <h2 className="text-2xl font-bold text-white">Website use</h2>
            <p className="mt-3">You may use this website to learn about dev.nova and contact us about potential work. You must not interfere with the website, attempt unauthorized access, submit harmful content, or use it for unlawful activity.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Project engagements</h2>
            <p className="mt-3">Website content and initial discussions are informational and do not create a client relationship. Scope, fees, timelines, intellectual property, support, and other project terms will be defined in a separate written agreement.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Content and intellectual property</h2>
            <p className="mt-3">Unless stated otherwise, website design, text, graphics, and branding belong to NovaShield Cybertech LLP or their respective licensors. Portfolio references remain subject to the rights of the applicable owners.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Availability and liability</h2>
            <p className="mt-3">We work to keep website information accurate and available, but it may change and is provided without a guarantee of uninterrupted operation. To the extent permitted by law, NovaShield is not liable for indirect loss arising solely from use of this website.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-white">Contact</h2>
            <p className="mt-3">Questions about these terms can be sent to <a className="text-violet-300 underline underline-offset-4" href="mailto:contact@novashield.in">contact@novashield.in</a>.</p>
          </section>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
