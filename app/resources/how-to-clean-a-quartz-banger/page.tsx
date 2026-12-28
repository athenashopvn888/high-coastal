import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { jsonLdHtml } from "../../lib/storeIdentity";
import styles from "../resources.module.css";
import article from "./article.module.css";

const TITLE = "How to Clean a Quartz Banger Without Scorching It: A Clear-Quartz Care Guide";
const CANONICAL = "https://www.highcoastalcannabis.com/resources/how-to-clean-a-quartz-banger";
const DESCRIPTION =
  "Skip the cleanup a few times, run it too hot, and that glassy bucket turns cloudy, stained and tired-looking.";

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
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: "High Coastal Cannabis" },
  publisher: { "@type": "Organization", name: "High Coastal Cannabis" },
};

export default function HowToCleanAQuartzBangerPage() {
  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema) }} />
      <Navbar />
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <h1>{TITLE}</h1>
          <div className={styles.intro}>
            <p>Last checked: 2026-12-22</p>
            <p>
              Quartz starts clear and stays clear only if you treat it right. Skip the cleanup a few times, run it too hot, and that glassy bucket turns cloudy, stained and tired-looking. Here&apos;s how to clean a quartz banger: wipe out leftover residue with a dry cotton swab right after each use while the quartz is still warm, but not glowing hot, and wait until the banger is completely cool before you soak or wipe it with isopropyl alcohol. That&apos;s the routine in one breath. The rest of this guide is the why, grouped into parts, plus what chazzing is and how to avoid it. High Coastal Cannabis keeps it clear and no-pressure. For adults 19+.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.body} ${article.prose}`}>
        <article className={styles.section}>
          <h2>Part 1: How do you clean a quartz banger after use?</h2>
          <p>You clean a quartz banger after use by swabbing the inside with a dry cotton swab while it&apos;s still warm, letting it cool fully, and then, when needed, wiping it with a swab dipped in isopropyl alcohol.</p>
          <p>The three-step routine:</p>
          <ol>
            <li><strong>Dry swab while warm.</strong> After use, once the quartz is no longer glowing, run a dry cotton swab around the bottom and walls of the banger. Warm residue lifts easily. Cold residue sticks.</li>
            <li><strong>Let it cool completely.</strong> Set the banger down and leave it alone until it&apos;s back to room temperature. No rushing.</li>
            <li><strong>Alcohol when needed.</strong> Once cool, wipe with a cotton swab dipped in isopropyl alcohol to lift anything the dry swab left behind. Rinse with warm water, then dry.</li>
          </ol>
          <p>Most of the work happens in step one. Get the warm dry swab right, and the alcohol step becomes occasional rather than every time.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 2: What causes a chazzed quartz banger, and can you prevent it?</h2>
          <p>A chazzed quartz banger is caused by residue that&apos;s been overheated and baked onto the quartz, leaving a cloudy, white or dull patch, and yes, you can largely prevent it by not overheating and by swabbing while warm.</p>
          <p>&quot;Chazzing&quot; is the word people use for that cloudy, scorched look. Instead of wiping away, the leftover residue gets cooked onto the surface. Once it&apos;s baked in, it doesn&apos;t come off easily with a swab.</p>
          <div className={article.tableWrap}>
            <table className={article.table}>
              <thead>
                <tr>
                  <th>What you see</th>
                  <th>Likely cause</th>
                  <th>What to do</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Clear quartz, light residue</td>
                  <td>Normal use</td>
                  <td>Dry swab while warm</td>
                </tr>
                <tr>
                  <td>Dark or sticky buildup</td>
                  <td>Residue left after use</td>
                  <td>Cool, then alcohol wipe</td>
                </tr>
                <tr>
                  <td>Cloudy white patch that won&apos;t wipe off</td>
                  <td>Overheating; baked-on residue</td>
                  <td>Prevent going forward; clean gently</td>
                </tr>
                <tr>
                  <td>Crack or chip</td>
                  <td>Impact or thermal shock</td>
                  <td>Stop using it</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Prevention is simple and boring:</p>
          <ul>
            <li><strong>Don&apos;t overheat the banger.</strong> Too much heat is the main road to a cloudy patch.</li>
            <li><strong>Swab while warm, every time.</strong> Residue removed early never gets the chance to bake on.</li>
            <li><strong>Don&apos;t let old residue sit.</strong> Buildup left behind is what gets scorched next time.</li>
          </ul>
        </article>

        <article className={styles.section}>
          <h2>Part 3: How do you clean a dab banger if residue is already baked on?</h2>
          <p>To clean a dab banger with baked-on residue, let it cool completely, soak or wipe it with isopropyl alcohol, and gently work at the residue with a cotton swab, without scraping it with metal.</p>
          <p>Steps:</p>
          <ol>
            <li><strong>Cool it fully.</strong> Room temperature before any liquid touches it.</li>
            <li><strong>Alcohol soak or wipe.</strong> Isopropyl alcohol loosens sticky residue. Let it sit a little if needed.</li>
            <li><strong>Swab gently.</strong> Use cotton swabs to wipe the bottom and walls.</li>
            <li><strong>Warm-water rinse.</strong> Rinse away the alcohol and loosened residue.</li>
            <li><strong>Dry.</strong> Let it air-dry fully before the next use.</li>
          </ol>
          <p>A badly chazzed quartz banger may not go fully clear again. Cloudy patches that are baked in can stay put. The realistic goal is to remove what&apos;s removable and stop it from getting worse.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 4: Cleaning the dab tool</h2>
          <p>The dab tool picks up residue too, and it deserves the same care.</p>
          <ul>
            <li><strong>Wipe it after use.</strong> A dry cotton swab or a clean cloth removes most residue while it&apos;s still soft.</li>
            <li><strong>Alcohol for sticky spots.</strong> Once cool, a little isopropyl alcohol on a swab lifts what&apos;s left.</li>
            <li><strong>Rinse and dry.</strong> Warm water, then dry before putting it away.</li>
            <li><strong>Keep it separate.</strong> Store the tool clean so residue doesn&apos;t transfer back to the banger.</li>
          </ul>
          <p>If your tool is quartz, treat it like the banger: no sudden temperature changes, no scraping.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 5: Why thermal shock cracks bangers</h2>
          <p>Thermal shock happens when hot quartz meets cold liquid, and the sudden temperature change can crack the banger. It&apos;s the reason the cool-down step matters.</p>
          <p>Rules to avoid it:</p>
          <ul>
            <li><strong>Never run cold water over a hot banger.</strong> Wait until it&apos;s cool.</li>
            <li><strong>Never dip a hot banger into alcohol or water.</strong> Cool first, always.</li>
            <li><strong>Don&apos;t set a hot banger on a cold or wet surface.</strong> Let it rest somewhere dry.</li>
          </ul>
          <p>One plain safety line: isopropyl alcohol is flammable, so keep it away from any flame or heat, and make sure the banger is dry before heating it again.</p>
        </article>

        <article className={styles.section}>
          <h2>Part 6: How to keep a quartz banger clear</h2>
          <p>Knowing how to keep a quartz banger clear comes down to habits, not heroic cleaning sessions.</p>
          <p>Numbered checklist:</p>
          <ol>
            <li><strong>Swab after every use,</strong> while warm.</li>
            <li><strong>Cool completely</strong> before alcohol or water.</li>
            <li><strong>Avoid overheating</strong> the quartz.</li>
            <li><strong>Do an occasional alcohol wipe</strong> once cool.</li>
            <li><strong>Rinse with warm water</strong> and dry fully.</li>
            <li><strong>Clean the dab tool</strong> the same way.</li>
            <li><strong>Check for cracks or chips</strong> now and then.</li>
          </ol>
          <p>
            Keep your concentrates stored properly between uses too. Our guide on <Link href="/resources/how-to-store-rosin">how to store rosin</Link> covers that side.
          </p>
          <p>
            New to concentrates? Start with <Link href="/resources/what-is-rosin">what is rosin</Link>, or see how the categories compare in <Link href="/resources/solventless-vs-solvent-concentrates">solventless vs solvent concentrates</Link>.
          </p>
        </article>

        <article className={styles.section}>
          <h2>Quick answers on how to clean a quartz banger</h2>
          <ul>
            <li><strong>How to clean a quartz banger, in one line?</strong> Dry swab while warm, cool fully, alcohol only when cool.</li>
            <li><strong>How to clean a dab banger with baked-on residue?</strong> Cool, alcohol soak or wipe, gentle swab, warm rinse, dry.</li>
            <li><strong>What is a chazzed quartz banger?</strong> Quartz with cloudy, scorched residue baked on from overheating.</li>
            <li><strong>How to keep a quartz banger clear?</strong> Swab every time, don&apos;t overheat, and never add cold liquid to hot quartz.</li>
          </ul>
        </article>

        <article className={styles.section}>
          <h2>Questions? Ask us on Lakeshore Rd W</h2>
          <p>Now you know how to clean a quartz banger without scorching it: swab warm, cool completely, and save the alcohol for a cool banger. Want to talk it through? Come see High Coastal Cannabis at 1720 Lakeshore Rd W in Mississauga&apos;s Clarkson area. Clear help, no pressure. Adults 19+ only.</p>
          <p>Bring government-issued photo ID.</p>
        </article>
      </section>
      <Footer />
    </main>
  );
}
