import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

/* Starter policy — have it reviewed before relying on it. */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="October 2026">
      <p>
        This policy explains what information Invision Creative (“we”) collects through this website and the client portal, and how we use it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong className="text-bone">Inquiry details</strong> you submit through the contact form: name, company, email, phone, project details, timeline and budget.
        </li>
        <li>
          <strong className="text-bone">Client portal account details</strong>: your email address and sign-in activity, used to give you secure access to your project media.
        </li>
        <li>
          <strong className="text-bone">Basic technical data</strong> such as browser type and pages visited, collected by our hosting provider for security and performance.
        </li>
      </ul>
      <h2>How we use it</h2>
      <p>
        To respond to inquiries, deliver and secure your project files, and operate the website. We do not sell your information or share it with advertisers.
      </p>
      <h2>Service providers</h2>
      <p>
        We rely on trusted providers to run the site: website hosting and form handling, authentication for the client portal, and secure media hosting for photo and video delivery. They process data only to provide those services.
      </p>
      <h2>Cookies</h2>
      <p>
        The public site does not use advertising cookies. The client portal uses essential cookies to keep you signed in.
      </p>
      <h2>Retention & your choices</h2>
      <p>
        We keep inquiry and project records as long as needed to serve you and meet legal obligations. You can ask us to access, correct or delete your information at any time by emailing{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}
