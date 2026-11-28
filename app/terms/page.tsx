import type { Metadata } from "next";
import Link from "next/link";

import { EULA, LegalPage, Mail, Points, SELLER, Section } from "../components/legal";

export const metadata: Metadata = {
  title: "Terms of Sale — ELI",
  description: "The terms on which ELI v3, ELI Legal, ELI VR, ELI Creation Station and the ELI v3 Suite are sold.",
};

const link = "text-[color:var(--accent)] hover:underline";

export default function Terms() {
  return (
    <LegalPage
      kicker="Terms of Sale"
      title="Terms of Sale"
      intro={<>
        These terms apply when you buy a licence for ELI v3, ELI Legal, ELI VR, ELI Creation Station or
        the ELI v3 Suite from geteli.tech. Using the software is governed by the{" "}
        <a href={EULA} className={link}>ELI End User Licence Agreement</a> (the &ldquo;Licence
        Agreement&rdquo;), which comes with every download. Nothing in these terms affects your rights
        as a consumer under the law of the country where you live.
      </>}
    >
      <Section n="01" title="Who you are buying from">
        <p>
          You buy from {SELLER.name}, {SELLER.kind} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), whose details
          are shown above. Write to <Mail /> about anything to do with your order or licence.
        </p>
      </Section>

      <Section n="02" title="Try it first">
        <p>
          Every product runs free for seven days from its first use on a computer, with no key and no
          account. One trial per product and computer. Please use the trial to check the product works
          on your computer and does what you need before you buy.
        </p>
      </Section>

      <Section n="03" title="What you buy">
        <Points items={[
          <>A <strong className="text-[color:var(--fg)]">licence for one computer</strong>, paid once, with
            no subscription. Its terms are those of the Licence Agreement.</>,
          <>ELI v3 includes every ELI v3 (3.x) update. ELI Legal, ELI VR and ELI Creation Station each
            include their updates through version 1.x. A later major version (such as ELI v4) is a
            separate product.</>,
          <>The <strong className="text-[color:var(--fg)]">ELI v3 Suite</strong> is ELI v3 with ELI VR and
            ELI Creation Station on the same computer, under one key entered in ELI v3. It does not include
            ELI Legal, which is sold on its own.</>,
          <><strong className="text-[color:var(--fg)]">ELI Legal</strong> is a high-risk AI system under
            the EU AI Act (Annex III, point 8(a)), built to assist legal professionals, courts and tribunals.
            Its conformity assessment is not yet complete: until we state in writing that it is, it must not
            be used where a conformity-assessed system is required. It is not legal advice, and you remain
            responsible for every decision. Its licence sets out these terms in full.</>,
          <><strong className="text-[color:var(--fg)]">ELI Creation Station</strong> is an early release.
            What it does today is described on its download page; features described as coming later are
            not part of a purchase until they are released.</>,
          <>The software runs entirely on your computer, so what it can do depends on your hardware
            (memory, graphics card, disk space). The systems each product runs on are listed on the{" "}
            <Link href="/download/" className={link}>download page</Link>.</>,
          <>AI output can be wrong, incomplete or out of date. It is not professional advice; check it
            before relying on it.</>,
        ]} />
      </Section>

      <Section n="04" title="Prices and payment">
        <p>
          Prices are in euro and are the full price you pay, including any VAT. Payment is taken at
          checkout by our payment provider, Stripe; your card details go to Stripe and never reach us.
          If the checkout names a reseller (for example &ldquo;Sold through Link&rdquo;), that reseller
          sells the licence to you on our behalf and its terms also apply to the payment. Stripe emails
          your receipt.
        </p>
      </Section>

      <Section n="05" title="Delivery: one key per computer">
        <p>
          ELI never goes online to check a licence. Instead, each computer gets its own key, made from
          that computer&rsquo;s <strong className="text-[color:var(--fg)]">activation code</strong> (every
          ELI product shows it on its licence screen). We email to the address you give at checkout,
          normally within one working day:
        </p>
        <Points items={[
          "if you gave your computer's activation code at checkout, the key for that computer, ready to enter;",
          "if not, your licence number and how to send us the code; we then email that computer's key.",
        ]} />
        <p>
          To move your licence to another computer, choose <em>Deactivate this computer</em> on the old
          one and send us the new computer&rsquo;s code. If an email does not arrive, check your spam
          folder, then write to us.
        </p>
      </Section>

      <Section n="06" title="Your right to cancel">
        <p>
          If you are a consumer in the EU, you normally have 14 days to cancel an online purchase. For
          digital content such as a licence key, that right ends once delivery starts, if you asked for
          immediate delivery and acknowledged that you would lose it. At checkout you are asked to do
          both; delivery starts when we email your licence (section 5).
        </p>
        <p>
          Before we have emailed your licence, you can cancel for a full refund by writing to us. After
          that you cannot cancel because you changed your mind; that is what the free trial is for.
        </p>
        <p>
          This does not affect your rights if the software is faulty or not as described. Under the
          Consumer Rights Act 2022 (and the equivalent law where you live) you are entitled to have it
          put right, or to a price reduction or refund if it cannot be. Write to us and we will help.
        </p>
      </Section>

      <Section n="07" title="Refunds and chargebacks">
        <p>
          When a payment is refunded, reversed or charged back, the licence it paid for ends. You must
          then stop using the product under that licence and delete its keys. We withdraw the licence,
          and later releases of ELI refuse its keys.
        </p>
      </Section>

      <Section n="08" title="Keeping your licence to yourself">
        <p>
          Your keys are for your computers only. Do not share, publish, sell or transfer them, or use
          the software beyond the number of computers you bought. The Licence Agreement sets out the
          rest of what you may and may not do. We may withdraw a licence that is materially misused, as
          the Licence Agreement allows.
        </p>
      </Section>

      <Section n="09" title="Our responsibility to you">
        <p>
          We are responsible for supplying software that matches its description, with the updates
          described in section 3. Our liability is as set out in the Licence Agreement. Nothing in these
          terms or the Licence Agreement limits liability that cannot be limited by law, or your
          statutory rights as a consumer.
        </p>
      </Section>

      <Section n="10" title="Businesses">
        <p>
          If you buy for a business, the consumer rights in section 6 do not apply. Licences for three
          or more computers are priced separately; write to us.
        </p>
      </Section>

      <Section n="11" title="Changes to these terms">
        <p>
          We may change these terms for future purchases. The terms in force when you bought apply to
          that purchase.
        </p>
      </Section>

      <Section n="12" title="Law and complaints">
        <p>
          These terms are governed by the law of Ireland. If you are a consumer, you also keep the
          protection of the mandatory law of the country where you live, and you may bring a claim in
          its courts or in Ireland&rsquo;s. If something goes wrong, please write to us first at{" "}
          <Mail />; we will reply within five working days.
        </p>
      </Section>

      <p className="mt-14 text-sm text-[color:var(--mut)]">
        How we handle your personal data: <Link href="/privacy/" className={link}>Privacy Notice</Link>.
      </p>
    </LegalPage>
  );
}
