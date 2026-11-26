import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import RelatedPosts from "../../components/RelatedPosts";
import BlogCta from "../../components/BlogCta";

const SITE_URL = "https://www.yanakrukovets.com";
const SLUG = "vercel-firewall-bot-protection-without-blocking-good-bots";
const TITLE =
  "Vercel Firewall and Bot Protection: Block Bad Bots Without Blocking Google, AI Search, or Link Previews";
const DESCRIPTION =
  "How to set up the Vercel Firewall, Bot Protection, and the AI Bots ruleset without locking out Googlebot, ChatGPT and Perplexity fetchers, link previews, RSS readers, or your own API calls. Log mode first, bypass rules, rate limits, and how to test it.";
const IMAGE = "/images/blogs/secure-website-shield.png";
const IMAGE_ALT =
  "A laptop showing a browser window with a glowing blue shield and padlock in the middle of the screen";
const PUBLISHED = "2026-11-26";

const articleJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  image: `${SITE_URL}${IMAGE}`,
  url: `${SITE_URL}/blog/${SLUG}`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${SITE_URL}/blog/${SLUG}`,
  },
  author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Yana Krukovets", url: SITE_URL },
  publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Yana Krukovets", url: SITE_URL },
});

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Vercel Bot Protection block Googlebot?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not if Googlebot is verified. Vercel keeps a list of known bots and checks that a request claiming to be Googlebot really comes from Google before letting it skip the challenge. The bots that get hurt are the legitimate ones that aren't on that list or don't run JavaScript, like some link preview fetchers, RSS readers, and uptime monitors. Run the ruleset in Log mode first to see who it would catch.",
      },
    },
    {
      "@type": "Question",
      name: "Should I block AI crawlers with the Vercel AI Bots ruleset?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only if you don't want to appear in AI answers. AI bots come in three kinds: training crawlers like GPTBot and ClaudeBot, search crawlers like OAI-SearchBot and PerplexityBot, and fetchers like ChatGPT-User that load a page because a person asked about it. Blocking all of them removes you from ChatGPT, Claude, and Perplexity results. If you only object to training, disallow the training crawlers in robots.txt and leave the others alone.",
      },
    },
    {
      "@type": "Question",
      name: "Why shouldn't I put a challenge on my API routes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A challenge is a page that has to run in a browser tab. A fetch() call from your own front end, a sendBeacon analytics request, or a webhook from another service can't solve it, so the request just fails. For API routes, use a rate limit rule that returns 429, or a deny rule for traffic you are sure about.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between robots.txt and a firewall rule?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "robots.txt is a request. Well-behaved crawlers read it and follow it, and everything else ignores it. A firewall rule is enforced at Vercel's edge before the request reaches your app, so it works on bots that don't care what you asked. Use robots.txt to tell good bots what you want, and the firewall for the ones that don't listen.",
      },
    },
  ],
});

export default function VercelFirewallBotProtection() {
  return (
    <>
      <Head>
        <title>{`${TITLE} | Yana Krukovets`}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:type" key="og:type" content="article" />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta property="article:modified_time" content={PUBLISHED} />
        <meta property="article:author" content={SITE_URL} />
        <meta property="og:title" key="og:title" content={`${TITLE} | Yana Krukovets`} />
        <meta property="og:description" key="og:description" content={DESCRIPTION} />
        <meta property="og:url" key="og:url" content={`${SITE_URL}/blog/${SLUG}`} />
        <meta property="og:image" key="og:image" content={`${SITE_URL}${IMAGE}`} />
        <meta property="og:image:width" key="og:image:width" content="1536" />
        <meta property="og:image:height" key="og:image:height" content="1024" />
        <meta property="og:image:alt" key="og:image:alt" content={IMAGE_ALT} />
        <meta name="twitter:title" key="twitter:title" content={`${TITLE} | Yana Krukovets`} />
        <meta name="twitter:description" key="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" key="twitter:image" content={`${SITE_URL}${IMAGE}`} />
        <meta name="twitter:image:alt" key="twitter:image:alt" content={IMAGE_ALT} />
        <meta property="twitter:url" key="twitter:url" content={`${SITE_URL}/blog/${SLUG}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: faqJsonLd }}
        />
      </Head>

      <div className="content-wrapper">
      <article className="blog-article" aria-labelledby="blog-post-title">
        <div className="blog-article__inner">

          <Link href="/blog" className="blog-article__back">
            ← Back to Blog
          </Link>

          <header className="blog-article__header">
            <div className="blog-article__meta">
              <span className="blog-article__category">Security</span>
              <span aria-hidden="true">·</span>
              <time dateTime="2026-11-26">November 26, 2026</time>
              <span aria-hidden="true">·</span>
              <span>9 min read</span>
            </div>
          </header>

          <div className="blog-article__banner">
            <Image
              src={IMAGE}
              alt={IMAGE_ALT}
              width={1536}
              height={1024}
              className="blog-article__banner-img"
              priority
            />
          </div>
          <h1 id="blog-post-title" className="blog-article__title">
            Vercel Firewall and Bot Protection: Block Bad Bots Without Blocking
            Google, AI Search, or Link Previews
          </h1>
          <p className="blog-article__intro">
            My{" "}
            <Link href="/blog/how-i-protected-my-portfolio-site">
              last security post
            </Link>{" "}
            ended with &ldquo;Vercel&apos;s firewall rules are the next
            step.&rdquo; Turning on bot protection in Vercel takes one click.
            The hard part is everything it catches that you wanted to keep:
            the crawler that puts you in Google, the fetcher ChatGPT uses when
            someone asks about you, the preview card when a recruiter pastes
            your link into Slack. This is how I&apos;d set it up so the bad
            traffic stops and the good bots never notice.
          </p>

          <div className="blog-article__body">

            <section>
              <h2>What the Vercel Firewall Is Made Of</h2>
              <p>
                &ldquo;The firewall&rdquo; in the Vercel dashboard is several
                things stacked together, and they behave differently enough
                that it&apos;s worth knowing which one you&apos;re touching:
              </p>
              <ul>
                <li>
                  <strong>DDoS mitigation.</strong> Always on, every plan.
                  You don&apos;t configure it and it doesn&apos;t care about
                  good or bad bots, only floods.
                </li>
                <li>
                  <strong>Custom rules (the WAF).</strong> Your own
                  if-this-then-that rules. Match on path, user agent, IP,
                  country, headers, method and more, then log, deny,
                  challenge, rate limit, redirect, or bypass.
                </li>
                <li>
                  <strong>Managed rulesets.</strong> Rules Vercel maintains for
                  you. The two that matter here are{" "}
                  <strong>Bot Protection</strong>, which challenges traffic
                  that doesn&apos;t look like a real browser, and{" "}
                  <strong>AI Bots</strong>, which logs or denies known AI
                  crawlers.
                </li>
                <li>
                  <strong>Attack Challenge Mode.</strong> The panic button.
                  Every visitor gets a challenge until you turn it off.
                </li>
              </ul>
              <p>
                There&apos;s also <strong>BotID</strong>, an invisible check
                you add in code to specific routes. It lives in your app, not
                in the dashboard rules, and I&apos;ll come back to it for API
                routes.
              </p>
            </section>

            <section>
              <h2>The Good Bots You&apos;re About to Block</h2>
              <p>
                Before touching any setting, write down who is supposed to be
                able to read your site without a browser. For a portfolio or a
                small business site, the list is longer than it looks:
              </p>
              <ul>
                <li>
                  <strong>Search crawlers:</strong> Googlebot, Bingbot,
                  Applebot. Also Google&apos;s testing tools, like the live
                  test in Search Console and the Rich Results Test.
                </li>
                <li>
                  <strong>AI search and assistants:</strong> OAI-SearchBot and
                  ChatGPT-User, Claude-SearchBot and Claude-User, PerplexityBot
                  and Perplexity-User. The &ldquo;-User&rdquo; ones fetch a
                  page right now because a person asked about it.
                </li>
                <li>
                  <strong>Link previews:</strong> Slackbot, LinkedInBot,
                  facebookexternalhit, Twitterbot, Discordbot, WhatsApp. They
                  fetch your Open Graph tags and image to build the card.
                </li>
                <li>
                  <strong>Feed readers</strong> polling your RSS feed.
                </li>
                <li>
                  <strong>Monitoring:</strong> uptime checkers, PageSpeed
                  Insights, any cron job you run against your own site.
                </li>
                <li>
                  <strong>Webhooks</strong> from services that call your API,
                  like Stripe or GitHub.
                </li>
              </ul>
              <p>
                None of these run JavaScript the way a browser tab does. That
                one fact explains almost every way bot protection goes wrong.
              </p>
            </section>

            <section>
              <h2>A Challenge Is a Block for Anything That Isn&apos;t a Browser</h2>
              <p>
                When the firewall &ldquo;challenges&rdquo; a request, it
                answers with a page that runs a script in the visitor&apos;s
                browser, proves a real browser is there, and then lets them
                through. A person sees a short delay. A crawler that only
                reads HTML sees a page with no content on it, and that&apos;s
                what gets indexed, previewed, or quoted.
              </p>
              <p>
                So &ldquo;challenge&rdquo; sounds gentler than
                &ldquo;deny,&rdquo; but for the list above it lands the same
                way. Vercel softens this by letting <em>verified</em> bots
                skip challenges, which covers the big crawlers. Smaller
                preview fetchers, feed readers, and your own monitoring often
                aren&apos;t on that list.
              </p>
              <p>
                The same goes for your own API routes. A{" "}
                <code>fetch()</code> call from your front end can&apos;t solve a
                challenge page. Neither can <code>navigator.sendBeacon</code>,
                which is how the analytics on this site send events. Put a
                challenge on <code>/api/*</code> and you&apos;ve broken your
                own site for real visitors.
              </p>
            </section>

            <section>
              <h2>Never Allow a Bot by Its User Agent</h2>
              <p>
                The obvious fix for &ldquo;Bot Protection is catching
                Googlebot&rdquo; is a custom rule: if the user agent contains{" "}
                <code>Googlebot</code>, bypass. Don&apos;t. A user agent is a
                string the client picks, and every scraper on the internet
                already knows to claim it&apos;s Googlebot. That rule turns
                your firewall off for anyone who reads this paragraph.
              </p>
              <p>
                Verified bots are different. Vercel checks that a request
                claiming to be Googlebot actually comes from Google&apos;s
                published IP ranges (and for some bots, a cryptographic
                signature on the request). That&apos;s the check you want,
                and the managed rulesets already do it. If you need to
                special-case a bot that isn&apos;t verified, match on
                something it can&apos;t fake, like the IP ranges the service
                publishes, and scope the rule to the paths it needs.
              </p>
              <p>
                The reverse mistake is just as common: blocking any user agent
                that contains <code>bot</code>. That catches Googlebot,
                Bingbot, Slackbot, and LinkedInBot in one go.
              </p>
            </section>

            <section>
              <h2>The Setup, in the Order I&apos;d Do It</h2>

              <h3>1. Start every rule in Log mode</h3>
              <p>
                Every custom rule and managed ruleset in Vercel can run with a
                Log action. It records what would have matched and lets the
                request through. Turn things on in Log, leave them for a week,
                and read the Firewall tab: which user agents, which paths,
                which countries. You&apos;ll find something you didn&apos;t
                expect. Then switch to the real action.
              </p>

              <h3>2. Bypass the files that exist for machines</h3>
              <p>
                Some URLs on your site are there only for bots, and
                challenging them makes no sense. On this site that&apos;s{" "}
                <code>/robots.txt</code>, <code>/sitemap.xml</code>,{" "}
                <code>/rss.xml</code>, <code>/llms.txt</code>, and the images
                in <code>/images/</code> that link previews pull in. One
                custom rule covers them:
              </p>
              <pre className="blog-article__code"><code>{`Rule: "Machine-readable files"
If   Request Path  equals       /robots.txt
or   Request Path  equals       /sitemap.xml
or   Request Path  equals       /rss.xml
or   Request Path  equals       /llms.txt
or   Request Path  starts with  /images/
Then Bypass`}</code></pre>
              <p>
                Bypass skips the rest of the WAF for those requests. DDoS
                mitigation still applies, so this doesn&apos;t open a hole
                anyone can flood. Keep the list short: static, public files
                only, nothing that runs code.
              </p>

              <h3>3. Block the junk you&apos;re sure about</h3>
              <p>
                A Next.js site has no <code>/wp-login.php</code>. Scanners
                ask for it anyway, along with <code>/xmlrpc.php</code>,{" "}
                <code>/.env</code>, <code>/.git/config</code> and a long tail
                of PHP admin panels. Nobody legitimate ever requests these on
                your site, so a deny rule here has no false positives. Check
                your Log data for the paths that actually show up and add
                those.
              </p>
              <pre className="blog-article__code"><code>{`Rule: "Scanner paths"
If   Request Path  starts with  /wp-
or   Request Path  ends with    .php
or   Request Path  starts with  /.env
or   Request Path  starts with  /.git
Then Deny`}</code></pre>
              <p>
                If your site really is WordPress, skip this one, obviously.
              </p>

              <h3>4. Turn on Bot Protection, after a week of logs</h3>
              <p>
                With the bypass rule in place, set the Bot Protection managed
                ruleset to Log and read what it catches. You want to see curl,
                Python scripts, headless browsers and scrapers. If you see
                a preview fetcher, a feed reader, or your uptime monitor, add
                a narrow exception for it before switching to Challenge.
              </p>

              <h3>5. Decide what you actually want from AI bots</h3>
              <p>
                The AI Bots ruleset can deny known AI crawlers in one switch.
                Before you flip it, split them into three groups, because
                they do different things:
              </p>
              <ul>
                <li>
                  <strong>Training crawlers</strong> (GPTBot, ClaudeBot, CCBot,
                  Google-Extended) collect pages for model training.
                </li>
                <li>
                  <strong>Search crawlers</strong> (OAI-SearchBot,
                  Claude-SearchBot, PerplexityBot) build the index that AI
                  search answers come from.
                </li>
                <li>
                  <strong>User fetchers</strong> (ChatGPT-User, Claude-User,
                  Perplexity-User) load your page because someone typed a
                  question and the assistant went to read you.
                </li>
              </ul>
              <p>
                Denying all of them takes you out of ChatGPT, Claude, and
                Perplexity answers. For a portfolio that&apos;s the opposite
                of the goal: I spent a whole post on{" "}
                <Link href="/blog/ai-search-seo-for-developer-portfolio">
                  making this site readable to AI search
                </Link>
                , and the analytics here track visits that come from AI
                assistants. So this site leaves the AI Bots ruleset off, and
                its <code>robots.txt</code> explicitly allows those bots.
              </p>
              <p>
                If you don&apos;t want your writing in training data but do
                want to show up in answers, you can do that in{" "}
                <code>robots.txt</code>: disallow the training crawlers, allow
                the search crawlers and the user fetchers. The big AI
                companies document that their bots respect it. The firewall
                is for crawlers that ignore <code>robots.txt</code>, and those
                you can find in your logs and deny one at a time.
              </p>

              <h3>6. Rate limit API routes instead of challenging them</h3>
              <p>
                For <code>/api/*</code>, use a rate limit rule: a number of
                requests per IP per time window, and a 429 response when
                someone goes over. The chatbot on this site already limits
                itself in code, but a firewall limit stops the request before
                the serverless function starts, which means you don&apos;t pay
                for the function run either.
              </p>
              <pre className="blog-article__code"><code>{`Rule: "Chat API rate limit"
If   Request Path  equals  /api/chat
and  Method        equals  POST
Then Rate Limit  10 requests / 60 seconds per IP  →  429`}</code></pre>
              <p>
                Set the firewall limit a little looser than the one in your
                code, so the friendlier app-level error message is what real
                users see, and the firewall only catches floods.
              </p>
              <p>
                For an endpoint that costs real money per call, like an AI
                chat, BotID is worth a look. You add it to the specific
                routes you want protected, it checks the browser silently, and
                the server rejects requests that fail. Crawlers never call your
                chat endpoint, so it can&apos;t hurt your SEO.
              </p>

              <h3>7. Keep Attack Challenge Mode for emergencies</h3>
              <p>
                If you&apos;re getting hammered, Attack Challenge Mode is the
                right button. Verified bots still get through, so Google
                won&apos;t drop you for an afternoon of it. Preview fetchers,
                feed readers, and anything unverified will fail the whole time
                it&apos;s on. Turn it off as soon as the attack stops, and put
                a reminder somewhere so you don&apos;t forget it for a month.
              </p>
            </section>

            <section>
              <h2>How to Check You Didn&apos;t Break Anything</h2>
              <p>
                Pretending to be Googlebot from your laptop is a useful test,
                because it should <em>not</em> work. Your laptop isn&apos;t
                coming from Google&apos;s IPs, so a protected page should
                challenge you. The machine-readable files should still answer
                with 200:
              </p>
              <pre className="blog-article__code"><code>{`# Fake Googlebot: should be challenged or denied on protected pages
curl -I -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \\
  https://www.example.com/blog

# Bypassed files: should return 200
curl -I https://www.example.com/robots.txt
curl -I https://www.example.com/rss.xml`}</code></pre>
              <p>Then test the real bots with their own tools:</p>
              <ul>
                <li>
                  Google Search Console, URL Inspection, &ldquo;Test live
                  URL.&rdquo; If the rendered HTML shows a challenge page,
                  Googlebot is being blocked. My{" "}
                  <Link href="/blog/google-search-console-guide">
                    Search Console guide
                  </Link>{" "}
                  walks through where that is.
                </li>
                <li>
                  The{" "}
                  <a
                    href="https://www.linkedin.com/post-inspector/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn Post Inspector
                  </a>
                  , plus pasting a link into a Slack or Discord message to
                  yourself. You want a title, description, and image.
                </li>
                <li>
                  Your feed reader, refreshed by hand.
                </li>
              </ul>
              <p>
                Over the next few weeks, keep an eye on two things. Crawl
                stats in Search Console should not show a jump in 403
                responses. And if you track where visits come from, referrals
                from ChatGPT and Perplexity shouldn&apos;t suddenly drop to
                zero. If either one moves the week you changed the firewall,
                you know where to look.
              </p>
            </section>

            <section>
              <h2>The Short Version, as a Checklist</h2>
              <ul>
                <li>List the bots you need before changing any setting.</li>
                <li>Run every new rule in Log for about a week first.</li>
                <li>
                  Bypass <code>robots.txt</code>, the sitemap, the RSS feed,{" "}
                  <code>llms.txt</code>, and Open Graph images.
                </li>
                <li>Deny scanner paths your stack doesn&apos;t have.</li>
                <li>
                  Never allow or block a bot by user agent alone. Rely on
                  verified bots.
                </li>
                <li>
                  Choose AI bots by group: training, search, user fetchers.
                </li>
                <li>Rate limit API routes. Never challenge them.</li>
                <li>Attack Challenge Mode only during an attack.</li>
                <li>
                  Test with a fake Googlebot, Search Console&apos;s live test,
                  and a real link preview.
                </li>
              </ul>
            </section>

            <section className="blog-article__faq">
              <h2>Frequently Asked Questions</h2>

              <details className="blog-article__faq-item">
                <summary className="blog-article__faq-question">
                  Does Vercel Bot Protection block Googlebot?
                </summary>
                <p className="blog-article__faq-answer">
                  Not if Googlebot is verified. Vercel keeps a list of known
                  bots and checks that a request claiming to be Googlebot
                  really comes from Google before letting it skip the
                  challenge. The bots that get hurt are the legitimate ones
                  that aren&apos;t on that list or don&apos;t run JavaScript,
                  like some link preview fetchers, RSS readers, and uptime
                  monitors. Run the ruleset in Log mode first to see who it
                  would catch.
                </p>
              </details>

              <details className="blog-article__faq-item">
                <summary className="blog-article__faq-question">
                  Should I block AI crawlers with the Vercel AI Bots ruleset?
                </summary>
                <p className="blog-article__faq-answer">
                  Only if you don&apos;t want to appear in AI answers. AI bots
                  come in three kinds: training crawlers like GPTBot and
                  ClaudeBot, search crawlers like OAI-SearchBot and
                  PerplexityBot, and fetchers like ChatGPT-User that load a
                  page because a person asked about it. Blocking all of them
                  removes you from ChatGPT, Claude, and Perplexity results. If
                  you only object to training, disallow the training crawlers
                  in robots.txt and leave the others alone.
                </p>
              </details>

              <details className="blog-article__faq-item">
                <summary className="blog-article__faq-question">
                  Why shouldn&apos;t I put a challenge on my API routes?
                </summary>
                <p className="blog-article__faq-answer">
                  A challenge is a page that has to run in a browser tab. A{" "}
                  <code>fetch()</code> call from your own front end, a{" "}
                  <code>sendBeacon</code> analytics request, or a webhook from
                  another service can&apos;t solve it, so the request just
                  fails. For API routes, use a rate limit rule that returns
                  429, or a deny rule for traffic you are sure about.
                </p>
              </details>

              <details className="blog-article__faq-item">
                <summary className="blog-article__faq-question">
                  What is the difference between robots.txt and a firewall
                  rule?
                </summary>
                <p className="blog-article__faq-answer">
                  robots.txt is a request. Well-behaved crawlers read it and
                  follow it, and everything else ignores it. A firewall rule is
                  enforced at Vercel&apos;s edge before the request reaches
                  your app, so it works on bots that don&apos;t care what you
                  asked. Use robots.txt to tell good bots what you want, and
                  the firewall for the ones that don&apos;t listen.
                </p>
              </details>
            </section>

          </div>

          <footer className="blog-article__footer">
            <BlogCta />
            <Link href="/blog" className="blog-article__back blog-article__back--bottom">
              ← Back to Blog
            </Link>
          </footer>

          <RelatedPosts currentSlug="vercel-firewall-bot-protection-without-blocking-good-bots" />

        </div>
      </article>
      </div>
    </>
  );
}
