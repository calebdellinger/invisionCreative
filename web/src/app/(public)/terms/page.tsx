import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Use" };

/* Starter terms — have them reviewed before relying on them. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="October 2026">
      <p>By using this website or the client portal you agree to these terms.</p>
      <h2>Use of the site</h2>
      <p>Content on this site is provided for general information about our services. Don’t misuse the site or attempt to access areas you aren’t authorized to use.</p>
      <h2>Our work</h2>
      <p>
        Photos, video, scans and other media shown on this site are owned by Invision Creative or our clients and may not be copied or reused without written permission. Licensing for client projects is set out in each project agreement.
      </p>
      <h2>Client portal</h2>
      <p>
        Portal access is personal to you and your organization. Keep your password secure and let us know right away if you suspect unauthorized access. Downloads are licensed under your project agreement.
      </p>
      <h2>Quotes & projects</h2>
      <p>Information on this site isn’t an offer. Pricing, deliverables and timelines are confirmed in a written quote or agreement.</p>
      <h2>Liability</h2>
      <p>The site is provided “as is”. To the extent permitted by law, we aren’t liable for losses arising from use of the site.</p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </LegalPage>
  );
}
