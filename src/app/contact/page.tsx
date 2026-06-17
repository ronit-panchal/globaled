import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";

export default function ContactPage() {
  return (
    <main>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Book your consultation and get a clearer study abroad plan."
              description="This page is built as the primary conversion hub for consultation bookings, shortlisted destinations, and estimate-led student discussions."
            />
            <div className="mt-8 rounded-[30px] bg-slate-950 p-8 text-white">
              <p className="text-xl font-semibold">Speak to the GlobalEd team</p>
              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <p>Phone: +91 99999 99999</p>
                <p>Email: hello@globaled.co.in</p>
                <p>Address: Add the office address here before launch.</p>
                <p>Hours: Monday to Saturday, 10:00 AM to 7:00 PM</p>
              </div>
            </div>
          </div>

          <LeadForm
            formType="contact"
            sourcePage="/contact"
            title="Get your consultation started"
            description="Share your target country, course, and timeline so the team can respond with a more useful first conversation."
          />
        </div>
      </section>
    </main>
  );
}
