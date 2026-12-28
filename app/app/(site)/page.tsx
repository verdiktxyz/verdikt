import SiteHeader from "./SiteHeader";
import InvestorContact from "./InvestorContact";
import {questions, url, title, description, image, alt, graph} from "./meta";
export const metadata = {
 title, description, alternates:{canonical:url},
 openGraph:{title,description,url,type:"website",siteName:"Verdikt",images:[{url:image,width:1200,height:630,alt}]},
 twitter:{card:"summary_large_image",site:"@verdiktxyz",title,description,images:[{url:image,alt}]},
  icons: { icon: "/brand/favicon.svg" },
};
export default function Landing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(graph).replace(/</g,"\\u003c")}} />
      <a className="skip" href="#content">Skip to content</a>
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <section className="hero">
          <div>
            <div className="label">Prize escrow · Arc Testnet prototype</div>
            <h1>
              The jury signs.
              <br />
              <span>The money moves.</span>
            </h1>
            <p>
              Verdikt is building a protocol for prize payouts in judged
              competitions. Organizers lock prize funds on-chain before the
              competition begins. In this example, two of three designated
              judges sign the final ranking. Once the challenge period ends,
              winners can claim their prizes.
            </p>
            <div className="actions">
              <a href="#how" className="btn primary">
                Explore how it works →
              </a>
              <a href="#investors" className="btn">
                Investor overview ↗
              </a>
            </div>
            <p className="small">
              Designed for judged competitions, from campus challenges to
              hackathons.
            </p>
          </div>
          <div className="panel">
            <div className="row">
              <span className="label">Competition payout</span>
              <small>Illustration</small>
            </div>
            <strong>1,000 USDC</strong>
            <div className="bar"></div>
            <div className="row">
              Funds locked<b>Confirmed</b>
            </div>
            <div className="row">
              Jury signatures<b>2 of 3</b>
            </div>
            <div className="row">
              Challenge period<b>Completed</b>
            </div>
            <div className="row">
              Winner withdrawal<b>Available</b>
            </div>
          </div>
        </section>

        <section>
          <div className="label">02　/　The trust gap</div>
          <h2>
            Verdikt doesn’t make organizers honest.
            <br />
            <em>It makes them inspectable.</em>
          </h2>
          <p>
            A prize announcement tells entrants what they could win. How can
            they check that the money is there before they commit their time?
          </p>
        </section>

        <section id="how">
          <div className="label">03　/　How Verdikt works</div>
          <h2>From deposit to withdrawal</h2>
          <div className="grid">
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/0.svg" />
              <h3>Lock the funds</h3>
              <p>
                The organizer deposits the prize on-chain before entries open.
              </p>
            </article>
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/1.svg" />
              <h3>Sign the ranking</h3>
              <p>Two of three named judges sign the same final ranking.</p>
            </article>
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/2.svg" />
              <h3>Allow challenges</h3>
              <p>
                Funds stay locked while participants can contest the result.
              </p>
            </article>
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/3.svg" />
              <h3>Claim the prize</h3>
              <p>
                Once the window closes, winners can withdraw uncontested prizes.
              </p>
            </article>
          </div>
          <aside>
            <span className="label">↶ Refund path</span>Depositors could get a
            refund if a contest is cancelled or a deadline is missed.
          </aside>
        </section>
        <section id="roles">
          <div className="label">04　/　One protocol. Three roles.</div>
          <div className="grid">
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/4.svg" />
              <h3>Organizers</h3>
              <p>Fund the prize and publish the rules, judges and deadlines.</p>
            </article>
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/5.svg" />
              <h3>Judges</h3>
              <p>Review entries and sign the ranking you endorse.</p>
            </article>
            <article>
              <img loading="lazy" decoding="async" alt="" src="/brand/6.svg" />
              <h3>Participants</h3>
              <p>
                Check the funds before entering and claim your prize if you win.
              </p>
            </article>
          </div>
        </section>
        <section id="market">
          <div className="label">05　/　Pilot strategy</div>
          <div className="split">
            <div>
              <h2>Testing the idea.</h2>
              <p>
                Would showing entrants a funded prize pool change who signs up?
                We plan to test this with competition organizers and compare
                sign-ups, completed entries and payout times.
              </p>
            </div>
            <figure>
              <img
                src="/brand/map.svg" width="720" height="320" loading="lazy" decoding="async"
                alt="World map without a designated launch market"
              />
              <figcaption>Map data · Natural Earth</figcaption>
            </figure>
          </div>
        </section>
        <section id="uses">
          <div className="label">06　/　Where Verdikt fits</div>
          <div className="split item">
            <h3>Student competitions</h3>
            <p>Illustrative example — a student innovation prize in Senegal</p>
          </div>
          <div className="split item">
            <h3>Hackathons</h3>
            <p>Team awards for a working prototype</p>
          </div>
          <div className="split item">
            <h3>Creative contests</h3>
            <p>Prizes for a design brief</p>
          </div>
          <div className="split item">
            <h3>Community bounties</h3>
            <p>Rewards for selected contributions</p>
          </div>
          <div className="split item">
            <h3>Amateur esports</h3>
            <p>Tournament prizes based on rankings</p>
          </div>
        </section>
        <section id="business">
          <div className="label">07　/　Business model</div>
          <div className="split">
            <h2>Who pays?</h2>
            <p>
              One option to test is a fee paid by organizers for each funded
              competition. Pricing, willingness to pay and operating costs
              remain open questions.
            </p>
          </div>
        </section>
        <section id="trust">
          <div className="label">08　/　Trust & safeguards</div>
          <div className="split">
            <h2>What if a contest falls through?</h2>
            <p>
              If a deadline passes, the vault may allow cancellation depending on its state. Once cancelled, each depositor can claim their own contribution. Refunds require a separate transaction.
            </p>
          </div>
        </section>
        <div className="proof" id="testnet">
<div className="label">Technical evidence · Arc Testnet</div>
<h2>Inspect the prototype</h2>
<p>Each competition has its own prize vault. The prototype uses test USDC on Arc Testnet, chain ID 5042002. The repository documents a two-of-three signing demo and an internal review of an earlier contract version.</p>
<div className="actions"><a className="btn primary" href="/app">Try the testnet app →</a><a className="btn" href="https://github.com/verdiktxyz/verdikt/tree/10329eb69dc27bfbb0268a32b58d1d3066ce9d83/contracts">Read the contracts ↗</a></div>
<p className="refs"><a href="https://explorer.testnet.arc.io/address/0x29e46eF9C3E2DE095F1Cfe11a3cdD851aA5a2103">Factory configured in the app ↗</a> · <a href="https://explorer.testnet.arc.io/address/0x5EbeC44aF0E4EdCbB6Dc43bec32a262A0BadCF81">Historical demo vault ↗</a></p>
</div>
<section id="roadmap">
          <div className="label">09　/　Pilot roadmap</div>
          <div className="grid">
            <article>
              <h3>Discovery</h3>
              <p>Interview organizers, judges and entrants.</p>
            </article>
            <article>
              <h3>Prototype</h3>
              <p>
                Rehearse disputed results and refund claims with pilot participants using test assets.
              </p>
            </article>
            <article>
              <h3>Pilot preparation</h3>
              <p>
                Identify pilot partners and confirm who will lead operations and
                technical review.
              </p>
            </article>
          </div>
        </section>

        <div id="faq"><h2>Questions about Verdikt</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
<section id="investors" aria-labelledby="investment">
          <div className="label">10　/　For investors</div>
          <h2 id="investment"><span>Investor overview</span></h2>
          <p className="thesis">Can a visible prize pool help organizers win entrants’ trust? Verdikt lets entrants check the funds and jury rules before they commit to a competition.</p>
          <div className="grid">
            <article>
              <h3>First customers</h3>
              <p>We want to work with teams that run recurring judged contests. A hackathon organizer could show entrants a funded vault before registration closes.</p>
            </article>
            <article>
              <h3>Revenue hypothesis</h3>
              <p>Would organizers pay a fee per funded contest? We plan to compare what they would pay with the cost of helping judges sign results and handling support requests.</p>
            </article>
            <article>
              <h3>Pilot measures</h3>
              <p>On Arc Testnet, we plan to track time to fund a vault, successful claims and cases that need help. We’ll ask organizers whether they would run a second contest.</p>
            </article>
          </div>
          <p className="refs">Testnet prototype · Pricing has yet to be tested. <a href="#testnet">Inspect the prototype ↑</a></p>
          <h3>Discuss the pilot</h3>
          <InvestorContact />
        </section>
      </main>
      <footer>
        <a href="#top">
          <img width="614" height="121" src="/brand/logo.svg" alt="Verdikt — Back to top" />
        </a>
        <a href="#faq">FAQ</a><a href="/legal">Legal</a><a href="/privacy">Privacy</a><a href="https://x.com/verdiktxyz">@verdiktxyz</a>
      </footer>
    </>
  );
}
