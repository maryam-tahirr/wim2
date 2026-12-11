import { PageHero } from "../components/ui";
import { EMAILS } from "../config";

function Placeholder({ what }: { what: string }) {
  return (
    <div className="alert alert-info" role="note">
      <strong>Placeholder: approved legal text required</strong>
      WIM's approved {what} has not been supplied. This page must be replaced with reviewed text before launch, covering the jurisdictions where WIM operates.
    </div>
  );
}

export function Privacy() {
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How Women In Mentoring handles personal information and community privacy."
      />
      <section className="section">
        <div className="wrap narrow stack">
          <p className="muted">Latest update: December 2026</p>

          <p>
            Learn about the policies and privacy practices at{" "}
            <strong>Women In Mentoring (WIM)</strong>. Discover our commitment
            to protecting your personal data and ensuring your privacy across
            our website, mentorship programs, and community channels.
          </p>
          <p>
            Thank you for being a part of the Women In Mentoring community. Your
            participation and contributions are valuable to us and fellow
            members. We strive to maintain a high standard of trust, safety, and
            professionalism within our network. To ensure clarity and prevent
            any misunderstandings, we have established the following policy.
            Please read this Privacy Policy carefully.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>1. Introduction</h2>
          <p>
            By accessing the Women In Mentoring website, applying for
            mentorship, or joining our community channels, you agree to comply
            with our Terms &amp; Conditions and the guidelines outlined in this
            Privacy Policy.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>2. Membership and Payment</h2>
          <p>
            Where applicable, by enrolling in a paid membership tier of Women In
            Mentoring, you agree to pay for the membership plan as specified.
            Payment details, including the amount and billing frequency, are
            provided during the registration process. Paid membership benefits
            are activated upon successful payment.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            3. Collection of Personal Information
          </h2>
          <p>
            To process your applications, manage your membership, and provide
            the services associated with Women In Mentoring, we collect only the
            personal information necessary to respond to your enquiry or review
            your application. This may include your name, email address, phone
            number, photo, location/address, professional and academic
            background, LinkedIn profile, and payment details where applicable.
          </p>
          <p>
            Each form asks you to confirm that you have read this notice before
            submitting. This website does not set advertising cookies or run
            analytics scripts; however, fonts are loaded from Google Fonts,
            which receives your IP address when a page loads. We handle all
            personal information in accordance with applicable data protection
            laws and regulations.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            4. Use of Personal Information
          </h2>
          <p>
            We use your personal information solely for the purpose of
            responding to your enquiries, running WIM programs, managing your
            membership, and providing you with community resources. Specifically,
            this includes:
          </p>
          <ul className="check-list">
            <li>
              Verifying your identity and eligibility for membership or
              mentorship cohorts;
            </li>
            <li>
              Processing and managing membership payments where applicable;
            </li>
            <li>
              Communicating with you regarding your application, mentorship
              pairings, or membership status;
            </li>
            <li>
              Providing access to WIM&apos;s network resources, job boards, and
              community features;
            </li>
            <li>
              Notifying you about WIM updates, events, or relevant career
              opportunities;
            </li>
            <li>
              Resolving any administrative issues or disputes that may arise.
            </li>
          </ul>

          <h2 style={{ fontSize: "1.5rem" }}>
            5. Sharing of Personal Information
          </h2>
          <p>
            We do not sell your personal data. We may share your personal
            information only with trusted third-party service providers who
            assist us in operating the website and administering Women In
            Mentoring. These service providers are obligated to maintain the
            confidentiality and security of your personal information and are
            not permitted to use it for any other purpose.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>6. Your Rights</h2>
          <p>
            As a user or member of Women In Mentoring, you have rights regarding
            your personal information, including the right to access, correct,
            update, or request the deletion of your data. Questions about your
            data, or requests to update or remove it, can be sent to{" "}
            <a
              href={`mailto:${EMAILS.general}`}
              style={{ color: "var(--maroon)", fontWeight: 600 }}
            >
              {EMAILS.general}
            </a>
            .
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            7. Assisting Students, Fresh Graduates &amp; Early-Career Women in
            Law
          </h2>
          <p>
            Women In Mentoring connects law students, fresh graduates, and
            early-career professionals in the UAE and wider region who are
            seeking mentorship, internships, opportunities, or career guidance.
            We expect all members to uphold a supportive environment, offer
            constructive assistance when possible, and act as exemplary
            professionals at all times.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>8. Zero-Tolerance Policy</h2>
          <p>
            WIM strictly prohibits any form of aggressive language, profanity,
            discrimination, unauthorized advertisements, explicit content, or
            offensive jokes across all platforms and groups. Engaging in such
            behavior may result in immediate removal from Women In Mentoring.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            9. Confidentiality and Conflict of Interest
          </h2>
          <p>
            When seeking career guidance, asking general legal questions, or
            sharing insights within WIM spaces, please remain mindful of
            potential conflicts of interest among community members. Refrain
            from disclosing client names, counterparties, confidential case
            files, or any identifying details that could compromise
            professional confidentiality.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>10. Administrative Rights</h2>
          <p>
            Women In Mentoring administrators reserve the right to remove any
            statement, post, or member deemed unfit for the community, contrary
            to WIM rules or values, or for any other valid administrative
            reason.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            11. Enjoyable and Professional Atmosphere
          </h2>
          <p>
            We encourage all members to network, learn, and exchange knowledge
            in an enjoyable, safe, and respectful professional atmosphere.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>
            12. Amendments to the Privacy Policy
          </h2>
          <p>
            We reserve the right to update or modify this Privacy Policy at any
            time. Any changes take effect immediately upon posting the revised
            Privacy Policy on our website or notifying members directly. We
            encourage you to review this page periodically to stay informed
            about how we collect, use, and protect your personal information.
          </p>
          <p>
            By continuing to use our website or remain a member of Women In
            Mentoring, you acknowledge and accept the terms outlined in this
            Privacy Policy. Violation of these guidelines may result in the
            termination of your membership or platform access.
          </p>
        </div>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageHero
        crumb="Terms & Conditions"
        eyebrow="Legal"
        title="Terms & Conditions"
        lead="Community Rules, Membership Terms & Guidelines for Women In Mentoring (WIM)."
      />
      <section className="section">
        <div className="wrap narrow stack">
          <p className="muted">Latest update: December 2026</p>

          <p>
            Welcome to <strong>Women In Mentoring (WIM)</strong>. Our platform, WhatsApp communities, and mentorship networks exist to foster meaningful networking, career development, knowledge exchange, and mutual support among women in the legal profession and those closely connected to the legal industry.
          </p>
          <p>
            To preserve the quality, integrity, and safety of this space, all members and website users are required to adhere to the following Terms &amp; Conditions and Community Guidelines:
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>1. Membership, Eligibility &amp; Access</h2>
          <p>
            <strong>1.1 Eligibility &amp; Non-Transferability:</strong> Participation in the WIM community is dedicated to women who are legal professionals, law students, or professionals closely affiliated with the legal industry, based on accurate self-declarations. Membership—whether personal or corporate—is strictly non-transferable, and any changes to membership details are subject to administrative approval.
          </p>
          <p>
            <strong>1.2 Screening &amp; Approval:</strong> All applications, registrations, and community additions are subject to screening and approval by the WIM administration. WIM reserves the right to request identification or professional verification documents and holds the full right to accept or reject any application without providing reasons.
          </p>
          <p>
            <strong>1.3 Identity &amp; Transparency:</strong> Anonymous participants, unclear identities, or profiles that cannot be reasonably verified may be rejected without explanation and, if previously approved, may be removed without prior notice.
          </p>
          <p>
            <strong>1.4 Membership Status as a Condition of Access:</strong> Access to WIM WhatsApp communities, mentorship circles, and member resources is a privilege linked to eligibility and, where applicable, an active and paid annual WIM membership status.
          </p>
          <p>
            <strong>1.5 Non-Payment, Non-Renewal, Expiry &amp; Cancellation:</strong> If a member’s WIM membership becomes inactive due to non-payment of annual fees, non-renewal, or expiry for any reason, WIM may remove that individual from WIM WhatsApp groups and member channels after a seven (7) day administrative grace period, unless membership is renewed or reactivated within that timeframe. Members wishing to cancel or opt out of renewal must provide written notice at least thirty (30) calendar days prior to their renewal date.
          </p>
          <p>
            <strong>1.6 Lapsed Members &amp; Loss of Eligibility:</strong> Members who previously joined as active/paid members and later become inactive—including due to non-payment of renewal fees, career transition away from the legal sector, or any other loss of eligibility—may be removed from WIM groups in accordance with Clause 1.5 without prior notice.
          </p>
          <p>
            <strong>1.7 Re-Admission:</strong> Re-joining any WIM WhatsApp group or program after an accidental exit, voluntary departure, or disciplinary removal is subject to administrative approval and, where applicable, proof of active membership payment and eligibility.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>2. Introduction Requirement</h2>
          <p>
            All new members are encouraged to introduce themselves upon joining the community. Please share a brief professional introduction along with your LinkedIn profile link to facilitate meaningful and transparent connections.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>3. Professional Conduct &amp; Community Culture</h2>
          <p>
            Treat all WIM spaces—both on the website and within WhatsApp groups—as an extension of your professional workplace. Any content or behavior unsuitable for a professional environment is strictly unacceptable.
          </p>
          <p>
            Senior members are warmly encouraged to guide, mentor, and support junior lawyers, students, and newcomers entering the UAE and regional legal market.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>4. Zero-Tolerance Policy</h2>
          <p>The following behaviors are strictly prohibited and may result in immediate removal without warning:</p>
          <ul className="check-list">
            <li>Aggressive, abusive, or disrespectful behavior</li>
            <li>Profanity, discrimination, racism, or hate speech</li>
            <li>Adult, explicit, or inappropriate content</li>
            <li>Harassment, intimidation, or offensive “humor”</li>
            <li>Spam or repeated irrelevant posting</li>
            <li>Unauthorized advertising or repeated self-promotion</li>
          </ul>

          <h2 style={{ fontSize: "1.5rem" }}>5. Promotions, Advertising &amp; Direct Messages (DMs)</h2>
          <p>
            <strong>5.1 Job Posts &amp; Career Content:</strong> Job opportunities, vacancies, and career-related posts are welcome only on the official WIM Jobs board or in dedicated WIM career groups created for this purpose, and should not be broadcast across general discussion groups.
          </p>
          <p>
            <strong>5.2 Promotional Content:</strong> Promotional content (including events, services, products, law firm marketing, or paid offerings) requires prior written approval from the WIM administration.
          </p>
          <p>
            <strong>5.3 Unsolicited DMs:</strong> Sending unsolicited private messages (DMs) to fellow members for marketing, sales, recruitment, or self-promotion is strictly prohibited and may result in immediate removal and cancellation of WIM membership or access privileges.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>6. Mentorship Category (Students, Fresh Graduates &amp; Early-Career Professionals)</h2>
          <p>
            <strong>6.1 Eligibility:</strong> The WIM Mentorship category is designed specifically for law students, fresh graduates, and early-career professionals with up to two (2) years of post-qualification or industry experience. And The candidate should be 18 years old or above.
          </p>
          <p>
            <strong>6.2 Time-Limited Benefit &amp; Review:</strong> Mentorship access is a time-limited benefit and is subject to periodic eligibility review by the WIM administration.
          </p>
          <p>
            <strong>6.3 Upgrade Requirement:</strong> Once a mentee exceeds the two-year experience threshold or otherwise becomes ineligible for the mentorship tier, they must upgrade to a standard eligible WIM membership category (where available) to retain access to WIM WhatsApp groups and resources. Failure to upgrade may result in removal after a seven (7) day administrative grace period.
          </p>
          <p>
            <strong>6.4 Separate Groups:</strong> WIM may maintain dedicated groups for specific cohorts, practice areas, or mentorship tracks and reserves the right to restrict group access based on membership tier and eligibility.
          </p>

          <h2 style={{ fontSize: "1.5rem" }}>7. Confidentiality, Ethics &amp; Conflicts of Interest</h2>
          <ul className="check-list">
            <li>Do not disclose client identities, confidential information, counterparties, or sensitive case details.</li>
            <li>Be mindful of potential conflicts of interest when seeking peer opinions or career guidance.</li>
            <li>All discussions within WIM platforms are informal and do not constitute formal legal advice.</li>
            <li>Group discussions, member lists, and shared materials must not be screenshotted, forwarded, published, or shared externally without explicit consent from the relevant parties and the WIM administration.</li>
          </ul>

          <h2 style={{ fontSize: "1.5rem" }}>8. Administrative Authority &amp; Enforcement</h2>
          <ul className="check-list">
            <li>WIM administrators reserve the right to delete any message or content deemed inappropriate, disruptive, or non-compliant.</li>
            <li>Administrators may remove or suspend any member at their sole discretion, with or without prior warning, to protect the integrity and safety of the community.</li>
            <li>All administrative decisions are final and non-negotiable.</li>
          </ul>

          <h2 style={{ fontSize: "1.5rem" }}>9. Amendments &amp; Updates</h2>
          <p>
            By accessing the Women In Mentoring website or remaining in any WIM community group, members agree to comply with these Terms &amp; Conditions as updated from time to time. Continued use or participation constitutes binding acceptance of any amendments.
          </p>

          <p>
            Our aspiration is to maintain <strong>Women In Mentoring</strong> as a trusted, respectful, and high-caliber community where women in law feel safe to connect, learn, and grow together. Thank you for your professionalism and cooperation.
          </p>
          <p>
            Warm regards,<br />
            <strong>Women In Mentoring (WIM) Administration</strong>
          </p>
          <p className="muted">
            For any questions regarding these Terms &amp; Conditions, please contact{" "}
            <a href={`mailto:${EMAILS.general}`} style={{ color: "var(--maroon)", fontWeight: 600 }}>
              {EMAILS.general}
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}