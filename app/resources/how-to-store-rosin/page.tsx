import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { jsonLdHtml } from "../../lib/storeIdentity";
import styles from "../resources.module.css";
import article from "./article.module.css";

const TITLE = "How to Store Rosin: Cool, Dark, Sealed, and No Cold-Jar Surprises";
const CANONICAL = "https://www.highcoastalcannabis.com/resources/how-to-store-rosin";
const DESCRIPTION =
  "Keep rosin sealed, cool and dark, in the container it came in or an airtight non-stick one, and follow the storage line on the label.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: "index,follow",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  url: CANONICAL,
  mainEntityOfPage: CANONICAL,
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "High Coastal Cannabis" },
  publisher: { "@type": "Organization", name: "High Coastal Cannabis" },
};

export default function HowToStoreRosinPage() {
  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema) }} />
      <Navbar />
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <h1>{TITLE}</h1>
          <div className={styles.intro}>
            <p>Last checked: 2026-12-09</p>
            <p>
              Rosin is fussy stuff. It&apos;s sticky, it&apos;s sensitive to heat and air, and it shows its mood in its colour and texture. Get the storage wrong and you&apos;ll notice. So here&apos;s how to store rosin, plainly. Keep it sealed, cool and dark, in the container it came in or an airtight non-stick one, and follow any storage line on the label. That&apos;s the core. The rest of this page is the why, grouped into parts, with a checklist at the end. High Coastal Cannabis keeps it clear and pressure-free. For adults 19+.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.body} ${article.prose}`}>
        <article className={styles.section}>
          <h2>Part 1: How do you store rosin?</h2>
          <p>You store rosin sealed, cool and dark, in its original container or an airtight non-stick container, and you follow the storage conditions printed on the label. Those four words, sealed, cool, dark, labelled, do most of the work.</p>
          <p>
            Quick refresher on what we&apos;re storing. Rosin is a solventless concentrate, made with heat and pressure rather than solvents. We cover the definition properly in <Link href="/resources/what-is-rosin">what is rosin</Link>, so we&apos;ll stay on the storage side here.
          </p>
          <p>Start with the label. Health Canada&apos;s guide to reading a cannabis label lists rosin under the cannabis extracts class, and every product label has to show recommended storage conditions, such as temperature, light or humidity. That line is written for the product in your hand. Read it before you read anyone&apos;s general advice, ours included.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 2: Does rosin go bad, and should you keep it in the fridge?</h2>
          <p>Rosin changes over time, especially with heat, light, air and temperature swings, and keeping it cold and sealed is a common way to slow that down. &quot;Go bad&quot; here means it drifts away from how it looked, felt and smelled when you opened it.</p>
          <p>What that drift looks like, in plain observation words, according to a Weedmaps storage guide:</p>
          <div className={article.tableWrap}>
            <table className={article.table}>
              <thead>
                <tr>
                  <th>What you might notice</th>
                  <th>What it usually points to</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Less aroma than when you opened it</td>
                  <td>Too much air, heat or time</td>
                </tr>
                <tr>
                  <td>Colour getting darker</td>
                  <td>Air and light exposure</td>
                </tr>
                <tr>
                  <td>Texture drier, wetter or separating</td>
                  <td>Temperature swings or moisture</td>
                </tr>
                <tr>
                  <td>Visible mould or an off smell</td>
                  <td>Discard it. No exceptions.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>So, does rosin go bad? It can change, and it can spoil if moisture gets in. Most changes are slow. Mould is the hard stop.</p>
          <p><strong>Should rosin be refrigerated?</strong> Plenty of people keep it in the fridge, and the guide we read calls refrigeration generally sufficient for everyday use, with the freezer as a longer-term option that needs careful thawing. But the label&apos;s storage line comes first. If it says something different, follow the label.</p>
          <p>The one fridge rule that matters most: <strong>don&apos;t open it cold.</strong> Opening a cold container in a warm room can pull condensation onto the rosin. Weedmaps suggests leaving a fridge-cold container closed for about 10 to 15 minutes before you open it, and longer, about 20 to 30, if it came out of the freezer. Let it warm up with the lid on. Then open.</p>
          <p>Also skip the back-and-forth. Moving it in and out of the cold over and over is exactly the kind of swing that changes texture.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 3: What&apos;s the right rosin storage container?</h2>
          <p>The right rosin storage container is airtight, non-stick and as small as the amount you have, and glass is the usual pick for longer-term storage. Here&apos;s how the common options compare:</p>
          <div className={article.tableWrap}>
            <table className={article.table}>
              <thead>
                <tr>
                  <th>Container</th>
                  <th>Good for</th>
                  <th>Watch out for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>The original container</td>
                  <td>Default; keeps the label with it</td>
                  <td>Close it properly every time</td>
                </tr>
                <tr>
                  <td>Small glass jar, tight lid</td>
                  <td>Longer storage</td>
                  <td>Pick one the rosin mostly fills</td>
                </tr>
                <tr>
                  <td>Silicone</td>
                  <td>Short-term, everyday access</td>
                  <td>Some silicone can absorb aroma over time</td>
                </tr>
                <tr>
                  <td>Parchment on its own</td>
                  <td>Brief handling only</td>
                  <td>Not airtight; not a storage method</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Glass is non-porous and generally doesn&apos;t interact with the aromatic compounds in rosin, which is why storage guides keep choosing it. Less empty space above the rosin means less air in the jar. Got a bigger amount? Split it into smaller containers so you&apos;re not opening the whole supply every time.</p>
          <p>If your rosin came in its own container, there&apos;s nothing wrong with leaving it there. Just keep the lid tight and the label attached.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 4: How should you handle rosin when you open it?</h2>
          <p>Handle rosin as little as possible, with a clean tool, and close the container again quickly. Every opening lets in air, light and a bit of room temperature.</p>
          <ul>
            <li><strong>Use a clean, dedicated tool.</strong> Not your fingers. Skin oils and leftover residue don&apos;t belong in the jar.</li>
            <li><strong>Take only what you need.</strong> Then put the container straight back.</li>
            <li><strong>Work quickly.</strong> Have your tool ready before you open the lid.</li>
            <li><strong>Keep it out of the sun.</strong> A windowsill or a bright counter is the wrong parking spot.</li>
          </ul>
        </article>

        <article className={styles.section}>
          <h2>Part 5: The rosin storage checklist</h2>
          <ol>
            <li>Read the label&apos;s storage line first.</li>
            <li>Keep it sealed in the original container or a small, airtight, non-stick one.</li>
            <li>Keep it cool, dark and steady. No temperature swings.</li>
            <li>From the fridge? Let it warm up with the lid on before opening.</li>
            <li>Use a clean tool and take only what you need.</li>
            <li>Check colour, texture and aroma now and then. Mould means it goes.</li>
            <li>Keep it out of sight and reach of children and pets.</li>
          </ol>
          <p>Still sorting out which concentrate is which? Our <Link href="/resources/solventless-vs-solvent-concentrates">solventless vs solvent concentrates</Link> breakdown is the place to start.</p>
        </article>

        <article className={styles.section}>
          <h2>How to store rosin: quick answers</h2>
          <ul>
            <li><strong>How to store rosin, in one line?</strong> Sealed, cool, dark, label followed.</li>
            <li><strong>Does rosin go bad?</strong> It changes with time, air, heat and light. Mould means discard.</li>
            <li><strong>Should rosin be refrigerated?</strong> Often, yes, if the label agrees. Let it warm up before opening.</li>
            <li><strong>What&apos;s the right rosin storage container?</strong> Airtight and non-stick. Glass for longer-term storage.</li>
          </ul>
        </article>

        <article className={styles.section}>
          <h2>Questions? Ask us on Lakeshore Rd W</h2>
          <p>Now you know how to store rosin without the guesswork: seal it, cool it, keep it dark, and never open it cold. Want to talk it through? Come see High Coastal Cannabis at 1720 Lakeshore Rd W in Mississauga&apos;s Clarkson area. Clear help, no pressure. Adults 19+ only.</p>
          <p>Bring government-issued photo ID.</p>
        </article>
      </section>
      <Footer />
    </main>
  );
}
