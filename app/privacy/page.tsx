import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, Mail, Points, SELLER, Section } from "../components/legal";

export const metadata: Metadata = {
  title: "Privacy Notice — ELI",
  description: "What personal data is handled when you use geteli.tech, try ELI, or buy a licence, and your rights.",
};

const link = "text-[color:var(--accent)] hover:underline";
const strong = "text-[color:var(--fg)]";

export default function Privacy() {
  return (
    <LegalPage
      kicker="Privacy Notice"
      title="Privacy Notice"
      intro={<>
        ELI is built so that very little of your data ever reaches anyone, us included. This notice
        explains what personal data is handled when you visit geteli.tech, use ELI, or buy a licence,
        why, for how long, and your rights. {SELLER.name} is the controller of that data; contact
        details are above.
      </>}
    >
      <Section n="01" title="The ELI software">
        <p>
          ELI v3, ELI Legal, ELI VR and ELI Creation Station run on your own computer. They contain no
          telemetry and send us nothing: not your conversations, memories, files, voice, screen or
          usage. Checking a licence happens on your computer, with no connection to us.
        </p>
        <p>
          Features that use the internet, such as a web search, are off until you turn them on, and
          then contact only the service you chose. That is between you and that service.
        </p>
        <p>
          A computer&rsquo;s <strong className={strong}>activation code</strong> is a one-way hash of its
          operating system&rsquo;s installation ID. It contains no name, account, location or hardware
          details, and we only receive it if you choose to send it to us.
        </p>
      </Section>

      <Section n="02" title="This website">
        <p>
          geteli.tech is hosted by GitHub (GitHub Pages) and delivered through Cloudflare. To serve
          pages and protect the site, they process technical data such as your IP address and browser
          details, under their own privacy policies. Downloads are served by GitHub. We use no analytics,
          advertising or tracking, and set no cookies; Cloudflare may set a strictly necessary security
          cookie to protect the site from abuse.
        </p>
      </Section>

      <Section n="03" title="When you buy a licence">
        <p>We handle:</p>
        <Points items={[
          <><strong className={strong}>Your name and email address</strong>: to send your licence, receipt and support replies.</>,
          <><strong className={strong}>What you bought</strong>: the product, price, date, licence and customer numbers, and Stripe&rsquo;s payment references.</>,
          <><strong className={strong}>Your billing country</strong> (and address where the checkout asks for it): for payment, tax and fraud checks.</>,
          <><strong className={strong}>Your computers&rsquo; activation codes</strong>, if you send them: to make each computer&rsquo;s key and keep the licence to the number of computers bought.</>,
          <><strong className={strong}>Your emails to us</strong>: to answer them.</>,
        ]} />
        <p>
          Your card details are entered on Stripe&rsquo;s checkout and never reach us. Your keys contain
          only your customer number, never your name or email.
        </p>
      </Section>

      <Section n="04" title="Why, and on what legal basis">
        <Points items={[
          <><strong className={strong}>To perform our contract with you</strong>: taking payment, delivering keys, moving a licence, support.</>,
          <><strong className={strong}>To meet legal obligations</strong>: keeping sales records for tax.</>,
          <><strong className={strong}>Our legitimate interests</strong>: preventing fraud and misuse, withdrawing refunded or misused licences, and keeping each licence to the computers it was sold for.</>,
        ]} />
        <p>We do not sell your data, use it for advertising, or make automated decisions about you.</p>
      </Section>

      <Section n="05" title="Who receives it">
        <Points items={[
          <><strong className={strong}>Stripe</strong> (Stripe Payments Europe Ltd, Ireland), which processes
            payments and sends receipts. Where the checkout names a reseller (such as Link), that
            reseller also receives your payment details, under its own privacy policy.</>,
          <><strong className={strong}>Our email provider</strong> (currently Proton AG, Switzerland, for{" "}
            <Mail />), which carries emails to and from us.</>,
          <><strong className={strong}>GitHub and Cloudflare</strong>, for the website (section 2).</>,
          <><strong className={strong}>Our accountant and the tax authorities</strong>, where the law requires.</>,
        ]} />
        <p>
          Some of these providers process data outside the European Economic Area (for example in the
          United States). They do so under an adequacy decision (such as the EU&ndash;US Data Privacy
          Framework, or Switzerland&rsquo;s) or the European Commission&rsquo;s standard contractual
          clauses.
        </p>
      </Section>

      <Section n="06" title="How long we keep it">
        <Points items={[
          "Sales records (what was bought, when, for how much, by whom): six years, as Irish tax law requires.",
          "Licence records (licence and customer numbers, activation codes): for as long as the licence can be used, and with the sales record after that.",
          "Support emails: as long as needed to help you, and no more than two years after the last one.",
        ]} />
        <p>
          You can ask us to erase your name and email earlier. We then keep only what tax law requires
          for the sale.
        </p>
      </Section>

      <Section n="07" title="How we protect it">
        <p>
          Names and email addresses are stored encrypted in our licence register, on our own computer.
          The register and its backups are encrypted, and access is limited to us.
        </p>
      </Section>

      <Section n="08" title="Your rights">
        <p>
          You can ask for a copy of your personal data, have it corrected or erased, restrict or object
          to its use, and receive it in a portable form. Write to <Mail />; we reply within one month.
        </p>
        <p>
          You can also complain to the Data Protection Commission in Ireland (
          <a href="https://www.dataprotection.ie" className={link}>dataprotection.ie</a>) or to the data
          protection authority where you live.
        </p>
      </Section>

      <Section n="09" title="Children">
        <p>Licences are sold to adults. We do not knowingly sell to, or collect data from, children under 16.</p>
      </Section>

      <Section n="10" title="Changes">
        <p>
          We will update this notice when what we do with personal data changes, and change the date
          above. The terms of your purchase are in the <Link href="/terms/" className={link}>Terms of Sale</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
