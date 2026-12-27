import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL, articlesInCategory } from "@/lib/site";

export const metadata = pageMetadata({
  title: "The Pasta Boutique: Independent Buying Guides for Pasta, Cutlery and Home Ovens",
  description:
    "Independent buying guides for pasta machines, kitchen knives, pizza ovens and boards, built on official manufacturer specifications.",
  path: "/",
  image: "/images/web/hero-home.jpg",
  absoluteTitle: true,
});

export default function HomePage() {
  const pastaCount = articlesInCategory("pasta").length;
  const knifeCount = articlesInCategory("knives").length;
  const ovenCount = articlesInCategory("ovens").length;
  const boardCount = articlesInCategory("boards").length;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description:
            "Independent buying guides and head-to-head comparisons for pasta machines, kitchen knives, pizza ovens and boards.",
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <JsonLd data={organizationJsonLd()} />
      <Header current="/" />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Independent Buying Guides</span>
              <h1 id="hero-title">Independent Buying Guides for Pasta, Cutlery, and Home Ovens</h1>
              <p className="hero-sub">
                Clear comparisons of pasta machines, kitchen knives, pizza ovens and boards, built on the specifications their makers publish.
                <br />
                Written for home cooks in the United States, the United Kingdom and Europe.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/finder/">Launch Equipment Finder</Link>
                <a className="btn btn-secondary" href="#buying-guides">Browse Buying Guides</a>
              </div>
            </div>
            <div className="hero-media">
              <img src="/images/web/hero-home.jpg" alt="Fresh tagliatelle nests on a wooden board beside a rolling pin, eggs and a jar of flour" width={1600} height={1067} />
            </div>
          </div>
        </section>

        <section className="section" id="buying-guides" aria-labelledby="guides-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Start Here</span>
                <h2 id="guides-title">Featured Buying Guides</h2>
              </div>
              <a className="text-link" href="#categories">All Buying Guides</a>
            </div>
            <div className="guide-grid">
              <article className="guide">
                <Link className="guide-photo" href="/articles/best-pasta-machines-for-home-cooks/" tabIndex={-1} aria-hidden="true">
                  <img src="/images/web/art-01-pasta-machines.jpg" alt="Fresh pasta sheet passing through the rollers of a manual pasta machine" width={1600} height={1067} />
                </Link>
                <span className="eyebrow">Pasta Machines</span>
                <h3><Link href="/articles/best-pasta-machines-for-home-cooks/">Best Pasta Machines for Home Cooks</Link></h3>
                <p>Manual rollers, electric extruders and stand-mixer attachments, compared on the pasta you want to make.</p>
              </article>
              <article className="guide">
                <Link className="guide-photo" href="/articles/best-kitchen-knives-for-italian-cooking/" tabIndex={-1} aria-hidden="true">
                  <img src="/images/web/cat-cutlery.jpg" alt="Cook chopping parsley with a chef's knife on a wooden cutting board" width={1600} height={1067} />
                </Link>
                <span className="eyebrow">Cutlery</span>
                <h3><Link href="/articles/best-kitchen-knives-for-italian-cooking/">Best Kitchen Knives for Italian Cooking and Pasta Prep</Link></h3>
                <p>Start with one good chef&apos;s knife, then add a bread knife and a mezzaluna for herbs.</p>
              </article>
              <article className="guide">
                <Link className="guide-photo" href="/articles/best-kitchenaid-pasta-attachments/" tabIndex={-1} aria-hidden="true">
                  <img src="/images/web/art-03-kitchenaid-pasta.jpg" alt="Dough being kneaded in the bowl of a stand mixer" width={1600} height={1066} />
                </Link>
                <span className="eyebrow">Pasta Machines</span>
                <h3><Link href="/articles/best-kitchenaid-pasta-attachments/">Best KitchenAid Pasta Attachments</Link></h3>
                <p>The roller and cutter set, the 3-in-1, the pasta roller and the Gourmet Pasta Press, compared.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section comparisons" aria-labelledby="cmp-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Head-to-Head</span>
                <h2 id="cmp-title">Comparisons</h2>
                <p className="section-intro">Two models, or two traditions, set side by side on official specifications, with the verdict first.</p>
              </div>
              <img className="sketch-tile cmp-head-sketch" src="/sketches/09-pasta-pot-steam.webp" alt="Ink sketch of a steaming pasta pot" width={400} height={400} />
              <Link className="text-link" href="/comparisons/">All Comparisons</Link>
            </div>
            <div className="cmp-grid">
              <article className="cmp">
                <span className="cmp-index">01</span>
                <span className="eyebrow">Pasta Machines</span>
                <h3><Link href="/articles/marcato-atlas-150-vs-imperia/">Marcato Atlas 150 vs Imperia</Link></h3>
                <p>Ten thickness settings and a 1.5 mm tagliolini cutter on the Marcato, or a simpler six-step dial with a brush and storage bag on the Imperia.</p>
                <Link className="text-link" href="/articles/marcato-atlas-150-vs-imperia/">Read the Comparison</Link>
              </article>
              <article className="cmp">
                <span className="cmp-index">02</span>
                <span className="eyebrow">Pizza &amp; Ovens</span>
                <h3><Link href="/articles/ooni-vs-gozney-pizza-oven/">Ooni vs Gozney</Link></h3>
                <p>The Ooni Koda 16 cooks 16-inch pizzas. The Gozney Arc has a thicker 20 mm stone and cooks 14-inch pizzas.</p>
                <Link className="text-link" href="/articles/ooni-vs-gozney-pizza-oven/">Read the Comparison</Link>
              </article>
              <article className="cmp">
                <span className="cmp-index">03</span>
                <span className="eyebrow">Cutlery</span>
                <h3><Link href="/articles/german-vs-french-vs-japanese-chef-knives/">German vs French vs Japanese Chef&apos;s Knives</Link></h3>
                <p>ZWILLING Pro and Wüsthof Classic set beside French chef&apos;s knives and the Japanese gyuto, and which tradition fits which way of cutting.</p>
                <Link className="text-link" href="/articles/german-vs-french-vs-japanese-chef-knives/">Read the Comparison</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="finder" aria-labelledby="finder-title">
          <div className="wrap">
            <div className="finder-inner">
              <div>
                <span className="eyebrow">Equipment Finder</span>
                <h2 id="finder-title">Find Your Match, Then Compare Side by Side</h2>
                <p>Answer a few questions to get a recommended model, then compare up to three models side by side. The Finder covers 51 models across five categories, with a switch between US and EU units.</p>
                <ul className="facts">
                  <li>51 Models</li>
                  <li>5 Categories</li>
                  <li>US and EU Units</li>
                  <li>Official Specifications</li>
                </ul>
              </div>
              <div className="finder-action">
                <Link className="btn btn-primary" href="/finder/">Launch Equipment Finder</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="categories" aria-labelledby="cat-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Browse by Category</span>
                <h2 id="cat-title">Category Directory</h2>
              </div>
            </div>
            <div className="cat-list">
              <Link className="cat-row" href="/category/pasta/">
                <span className="cat-index">01</span>
                <img className="sketch-tile cat-sketch" src="/sketches/01-pasta-machine.webp" alt="Ink sketch of a hand-crank pasta machine" width={400} height={400} />
                <span className="cat-name">Pasta Machines</span>
                <span className="cat-desc">Manual rollers, electric extruders, stand-mixer attachments and machine care.</span>
                <span className="cat-count">{pastaCount} Articles</span>
              </Link>
              <Link className="cat-row" href="/category/knives/">
                <span className="cat-index">02</span>
                <img className="sketch-tile cat-sketch" src="/sketches/04-chef-knife.webp" alt="Ink sketch of a chef knife and rosemary" width={400} height={400} />
                <span className="cat-name">Cutlery &amp; Knives</span>
                <span className="cat-desc">Chef&apos;s knives, knife traditions, cutting boards and knife care.</span>
                <span className="cat-count">{knifeCount} Articles</span>
              </Link>
              <Link className="cat-row" href="/category/ovens/">
                <span className="cat-index">03</span>
                <img className="sketch-tile cat-sketch" src="/sketches/06-pizza-oven-peel.webp" alt="Ink sketch of a domed pizza oven and peel" width={400} height={400} />
                <span className="cat-name">Cookware</span>
                <span className="cat-desc">Pizza ovens, countertop ovens, built-in ovens and pizza oven care.</span>
                <span className="cat-count">{ovenCount} Articles</span>
              </Link>
              <Link className="cat-row" href="/category/boards/">
                <span className="cat-index">04</span>
                <img className="sketch-tile cat-sketch" src="/sketches/07-cutting-board-mattarello.webp" alt="Ink sketch of a wooden board and rolling pin" width={400} height={400} />
                <span className="cat-name">Pasta Tools</span>
                <span className="cat-desc">Wooden pasta boards (spianatoia), cutting boards and handmade pasta tools.</span>
                <span className="cat-count">{boardCount} Articles</span>
              </Link>
              <div className="cat-row is-soon">
                <span className="cat-index">05</span>
                <img className="sketch-tile cat-sketch" src="/sketches/10-flour-and-eggs.webp" alt="Ink sketch of a flour sack, eggs and scoop" width={400} height={400} />
                <span className="cat-name">Ingredients</span>
                <span className="cat-desc">00 flour, semolina and bronze-die dried pasta.</span>
                <span className="cat-count">Coming Soon</span>
              </div>
              <div className="cat-row is-soon">
                <span className="cat-index">06</span>
                <img className="sketch-tile cat-sketch" src="/sketches/03-ravioli-pastry-wheel.webp" alt="Ink sketch of ravioli and a pastry wheel" width={400} height={400} />
                <span className="cat-name">Gifts</span>
                <span className="cat-desc">Pasta-making sets and gourmet Italian gift boxes.</span>
                <span className="cat-count">Coming Soon</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section care" aria-labelledby="care-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Keep It for Years</span>
                <h2 id="care-title">Care &amp; Technique Guides</h2>
                <p className="section-intro">Practical care guides checked against the manufacturers&apos; own manuals, each paired with the buying guides it supports.</p>
              </div>
            </div>
            <div className="care-grid">
              <article className="care-item">
                <div className="care-top">
                  <img className="sketch-tile care-sketch" src="/sketches/01-pasta-machine.webp" alt="" width={400} height={400} />
                  <span className="care-num">Care Guide</span>
                </div>
                <h3><Link href="/articles/how-to-clean-and-maintain-a-pasta-machine/">How to Clean and Maintain a Pasta Machine</Link></h3>
                <p>How to clean Marcato, Imperia and KitchenAid machines without water, and store them dry.</p>
                <span className="care-pair">Pairs with the pasta machine guides</span>
              </article>
              <article className="care-item">
                <div className="care-top">
                  <img className="sketch-tile care-sketch" src="/sketches/07-cutting-board-mattarello.webp" alt="" width={400} height={400} />
                  <span className="care-num">Care Guide</span>
                </div>
                <h3><Link href="/articles/how-to-care-for-and-season-a-wooden-cutting-board/">How to Care for and Season a Wooden Cutting Board or Pasta Board</Link></h3>
                <p>Daily cleaning, mineral oil and beeswax, and care for a wooden spianatoia.</p>
                <span className="care-pair">Pairs with the cutting board and pasta board guides</span>
              </article>
              <article className="care-item">
                <div className="care-top">
                  <img className="sketch-tile care-sketch" src="/sketches/05-whetstone-sharpening.webp" alt="" width={400} height={400} />
                  <span className="care-num">Care Guide</span>
                </div>
                <h3><Link href="/articles/how-to-sharpen-and-care-for-japanese-kitchen-knives/">How to Sharpen and Care for Japanese Kitchen Knives</Link></h3>
                <p>Whetstone grits, sharpening angles, honing, and the boards that protect a thin edge.</p>
                <span className="care-pair">Pairs with the Japanese knife guides</span>
              </article>
              <article className="care-item">
                <div className="care-top">
                  <img className="sketch-tile care-sketch" src="/sketches/06-pizza-oven-peel.webp" alt="" width={400} height={400} />
                  <span className="care-num">Care Guide</span>
                </div>
                <h3><Link href="/articles/how-to-season-and-clean-a-home-pizza-oven/">How to Season and Clean a Home Pizza Oven and Its Pizza Stone</Link></h3>
                <p>First-fire curing, cleaning the pizza stone with heat, and outdoor storage.</p>
                <span className="care-pair">Pairs with the pizza oven guides</span>
              </article>
            </div>
          </div>
        </section>
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
