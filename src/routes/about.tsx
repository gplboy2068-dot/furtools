import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Faq } from "@/components/faq";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { buildHead } from "@/lib/seo";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { ShieldCheck, Heart, Sparkles, Calculator, BookOpen, Cpu, Users, Target, Compass, ExternalLink, ArrowRight, PawPrint, Gift, MousePointerClick, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () =>
    buildHead({
      title: "About FurTools — Free Veterinary Calculators & Pet Care Platform",
      description:
        "Discover FurTools: a free, comprehensive platform providing pet calculators, breed guides, health trackers, food safety insights, and AI pet care assistants.",
      path: "/about",
      schemas: [
        organizationSchema(),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  const settings = useSiteSettings();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Header Banner */}
      <div className="relative mt-6 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-accent/40 to-sage/25 px-6 py-10 shadow-sm sm:px-10 sm:py-14">
        <PawPrint aria-hidden className="absolute -right-6 -top-6 size-36 rotate-12 text-primary/10" />
        <PawPrint aria-hidden className="absolute -bottom-8 right-24 size-24 -rotate-12 text-sage/20" />
        <PawPrint aria-hidden className="absolute bottom-6 left-1/2 hidden size-10 rotate-45 text-primary/10 sm:block" />
        <h1 className="relative font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          About {settings.companyName}
        </h1>
        <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
          Welcome to {settings.companyName}! If you have ever stood in your kitchen wondering &ldquo;how much should I actually feed my dog?&rdquo; or searched at midnight whether a food is safe for your cat — this page, and this whole website, was made for you.
        </p>
      </div>

      <div className="prose prose-neutral mt-12 max-w-none prose-p:leading-relaxed prose-li:marker:text-primary dark:prose-invert">
        {/* Our Story */}
        <section id="our-story" className="scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Heart className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Our Story
          </h2>
          <p className="first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.9] first-letter:text-primary">
            Hi, I&apos;m Firoz Khan, the person behind {settings.companyName}. This website did not start as a business plan. It started with a simple frustration that I think every pet parent knows well.
          </p>
          <p>
            Caring for a pet means a hundred small questions. How much food is right for this weight? What size crate, litter box, or coat do I need? Can my cat eat this, or is it dangerous? What should I name the new puppy? How do I train her without doing it wrong? None of these questions is big on its own — but finding a clear answer used to mean opening ten different websites, scrolling past endless ads, hitting a paywall, or being asked to create an account before seeing a single number. And half the time, two websites gave two different answers, with no way to know which one to trust.
          </p>
          <blockquote className="not-prose my-8 rounded-r-2xl border-l-4 border-primary bg-primary/5 px-6 py-5">
            <p className="font-display text-xl italic leading-relaxed text-foreground">
              I kept thinking: it should not be this hard. A pet parent who just wants to do right by their animal should be able to get a straight, honest answer in seconds — free, without signing up for anything.
            </p>
          </blockquote>
          <p>
            So I started building it myself. One calculator became ten. Ten became a hundred. Today {settings.companyName} has 245+ free tools — feeding and weight calculators, size planners, food-safety pages, breed guides, name generators, training planners — along with honest product reviews and guides, all in one place. Every tool is built around one idea: you ask a small, real question, and you get a clear answer you can actually use.
          </p>
          <p>
            The best part? Hearing from pet parents who found exactly what they needed — the right portion, the right size, a name that finally felt right. That is the moment this website was built for, and it is why I keep adding to it, tool by tool, page by page.
          </p>
        </section>

        {/* Section 1: What FurTools Is */}
        <section id="what-is-furtools" className="scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Compass className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            What is {settings.companyName}?
          </h2>
          <p>
            {settings.companyName} was founded on a simple truth: loving a pet is one of life's greatest joys, but navigating companion care can often feel overwhelming. From calculating precise daily caloric targets for a growing puppy to estimating equine feeding schedules or checking whether human food ingredients are toxic to feline family members, pet owners deal with complex, data-driven decisions every single day.
          </p>
          <p>
            Our platform brings together interactive software engineering, animal wellness data, and accessible content design into a single unified resource. Whether you require a rapid calculation, an in-depth breed comparison, or a structured budget planner for lifetime pet expenditures, {settings.companyName} delivers instant, high-utility answers right in your browser without paywalls, mandatory software installs, or intrusive advertising walls.
          </p>
        </section>

        {/* Section 2: Our Mission */}
        <section id="our-mission" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Target className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Our Mission
          </h2>
          <p>
            At {settings.companyName}, our mission is to make actionable, high-quality pet care tools and educational information universally accessible to companion animal guardians everywhere.
          </p>
          <p>
            We believe that financial constraints or lack of digital tool access should never stand between a pet parent and optimal care decisions. We achieve this mission through three foundational pillars:
          </p>
          <ul>
            <li>
              <strong>Uncompromising Accessibility:</strong> Every standard calculator, generator, and educational resource on {settings.companyName} is 100% free to use.
            </li>
            <li>
              <strong>Privacy-First Architecture:</strong> Your pet's data belongs to you. Our core calculators run entirely client-side inside your browser, ensuring your inputs and personal preferences remain private.
            </li>
            <li>
              <strong>Empowerment Through Education:</strong> We provide reliable baseline information that helps pet owners communicate more effectively with their licensed veterinary professionals.
            </li>
          </ul>
        </section>

        {/* Section: Who We Are */}
        <section id="who-we-are" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Users className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Who We Are
          </h2>
          <p>
            {settings.companyName} is built and directed by technology creator and developer{" "}
            <strong>Firoz Khan</strong>.
          </p>

          <div className="not-prose my-6 rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-accent/30 p-6 shadow-md transition-shadow hover:shadow-lg sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              <Link
                to="/author/$slug"
                params={{ slug: "firoz-khan" }}
                className="group relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 border-primary/20 bg-muted shadow-sm transition hover:border-primary/50 sm:size-24"
              >
                <img
                  src="/authors/firoz-khan.webp"
                  alt="Firoz Khan"
                  className="size-full object-cover object-center transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </Link>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Link
                      to="/author/$slug"
                      params={{ slug: "firoz-khan" }}
                      className="font-display text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
                    >
                      Firoz Khan
                    </Link>
                    <div className="text-xs font-semibold text-primary">
                      Founder / Content Creator
                    </div>
                  </div>
                  <Link
                    to="/author/$slug"
                    params={{ slug: "firoz-khan" }}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <span>View Author Profile</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Firoz Khan is a technology-focused content creator and developer who works on practical online tools and digital resources. He is the founder/creator behind FurTools, a pet-focused platform designed to make everyday pet care information, calculations, planning, and educational resources easier to access.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/60 pt-3">
                  <a
                    href="https://www.linkedin.com/in/firoz-khan-1153358a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-[#0077b5]/50 hover:bg-[#0077b5]/10 hover:text-[#0077b5]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="size-3 opacity-60" />
                  </a>
                  <a
                    href="https://www.instagram.com/rtibyfiroz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10 hover:text-[#E1306C]"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="size-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Who FurTools Is Designed For */}
        <section id="who-furtools-is-for" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Users className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Who {settings.companyName} is Designed For
          </h2>
          <p>
            {settings.companyName} is engineered to support a diverse spectrum of animal care species and owner needs. We recognize that every companion animal possesses unique physiological traits, dietary requirements, and behavioral profiles. Our specialized tool suites cater to:
          </p>

          <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐶 Dog Owners</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                From puppy growth tracking and dry kibble intake formulas to canine age converters, crate size calculators, and breed temperament comparisons.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐱 Cat Owners</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Feline hydration monitors, raw/canned food portioners, litter box placement planners, cat age translators, and ingredient toxicity checkers.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🦜 Bird Owners</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Avian dietary pellet ratios, cage volume estimators, humidity level guides, and species life expectancy lookup tools for parrots, finches, and cockatiels.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐰 Rabbit Owners</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Lagomorph hay balance calculators, leafy green portion estimators, space enclosure requirements, and GI stasis awareness checklists.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐠 Fish & Aquarium Hobbyists</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Tank volume calculators, bio-load capacity estimators, water change frequency planners, and freshwater to saltwater conversion utilities.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐹 Hamster & Small Pet Guardians</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Bedding depth guides, wheel diameter selectors, pocket pet life stage charts, and daily seed mix calculators for hamsters, guinea pigs, and gerbils.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🐴 Horse & Equine Caretakers</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Equine weight estimation metrics, forage ratio calculators, paddock size planners, and seasonal deworming schedule logs.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <h3 className="font-display font-semibold text-foreground">🦎 Other Companion & Exotic Animals</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Habitat lighting schedule trackers, enclosure temperature gradient guides, and specialty care resources for ferrets, turtles, and reptiles.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: What We Offer */}
        <section id="what-we-offer" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Calculator className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            What We Offer
          </h2>
          <p>
            The {settings.companyName} directory hosts a expansive range of companion care resources designed to solve specific daily challenges. Explore our key offerings below:
          </p>

          <ul>
            <li>
              <strong><Link to="/categories" className="text-primary hover:underline">Pet Calculators</Link>:</strong> Interactive tools for calculating Resting Energy Requirements (RER), Maintenance Energy Requirements (MER), ideal weight ranges, body condition scores (BCS), and age in human years.
            </li>
            <li>
              <strong>Pet Planners & Schedulers:</strong> Digital templates for organizing routine care, vaccination schedules, grooming appointments, and flea/tick preventative treatments.
            </li>
            <li>
              <strong><Link to="/care" className="text-primary hover:underline">Pet Trackers</Link>:</strong> Built-in logging systems for tracking weight changes over time, medication administration, symptom logs, and vet visit summaries.
            </li>
            <li>
              <strong><Link to="/names" className="text-primary hover:underline">Pet Name Generators</Link>:</strong> Creative name generator algorithms categorized by species, physical appearance, personality traits, and thematic origin stories.
            </li>
            <li>
              <strong><Link to="/breeds" className="text-primary hover:underline">Breed Guides</Link>:</strong> Comprehensive profiles covering coat shedding, energy levels, trainability, common health predispositions, and living space suitability.
            </li>
            <li>
              <strong><Link to="/compare" className="text-primary hover:underline">Breed Comparisons</Link>:</strong> Side-by-side comparative matrices analyzing two or more breeds to help prospective owners choose the perfect companion match.
            </li>
            <li>
              <strong><Link to="/foods" className="text-primary hover:underline">Pet Food Information</Link>:</strong> Ingredient safety databases, macro-nutrient breakdowns, safe fruit/vegetable listings, and toxic food prevention indexes.
            </li>
            <li>
              <strong><Link to="/care" className="text-primary hover:underline">Pet Care Resources</Link>:</strong> Step-by-step care walkthroughs, environmental enrichment ideas, home safety checklists, and seasonal care guides.
            </li>
            <li>
              <strong><Link to="/cost-planner" className="text-primary hover:underline">Pet Cost Tools</Link>:</strong> Comprehensive budgeting calculators estimating first-year acquisition expenses, annual maintenance, food, supplies, and emergency vet funds.
            </li>
            <li>
              <strong><Link to="/care" className="text-primary hover:underline">Pet Health Tracking</Link>:</strong> Specialized tracking modules helping owners monitor chronic conditions, post-surgery recovery, and senior pet mobility changes.
            </li>
            <li>
              <strong><Link to="/ai" className="text-primary hover:underline">AI-Powered Pet Tools</Link>:</strong> Conversational assistants providing instant answers to general behavioral, care, and training questions based on modern care standards.
            </li>
          </ul>
        </section>

        {/* Section 5: How FurTools Helps Pet Owners */}
        <section id="how-furtools-helps" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Heart className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            How {settings.companyName} Helps Pet Owners
          </h2>
          <p>
            Every day, thousands of pet parents face practical challenges that require immediate clarity. {settings.companyName} streamlines companion care by replacing guesswork with structured, scientific data.
          </p>
          <p>
            For instance, when transitioning a dog from puppy formulation to adult kibble, our calorie portioning calculators eliminate overfeeding risks. When adopting a rescue cat, our cost planners assist families in budgeting accurately for spay/neuter, vaccinations, and essential gear. By consolidating multi-species knowledge into accessible digital interfaces, {settings.companyName} saves pet owners valuable time while promoting healthier lifestyle choices for their animals.
          </p>
        </section>

        {/* Section 6: Our Approach to Content Quality */}
        <section id="content-quality" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <BookOpen className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Our Approach to Content Quality
          </h2>
          <p>
            Information integrity is the cornerstone of everything we publish at {settings.companyName}. We follow strict editorial protocols when developing tool algorithms, calculators, and educational articles:
          </p>
          <ul>
            <li>
              <strong>Peer-Reviewed Foundations:</strong> Our mathematical formulas for energy requirements and feeding guidelines derive from established veterinary standards, including WSAVA (World Small Animal Veterinary Association) and AAHA (American Animal Hospital Association) recommendations.
            </li>
            <li>
              <strong>Regular Audits & Updating:</strong> Companion animal nutrition and safety guidelines evolve. Our team periodically audits ingredient toxicity databases and breed statistics to ensure information stays accurate.
            </li>
            <li>
              <strong>Clear Language & Formatting:</strong> We avoid overly dense jargon, presenting complex veterinary concepts in clear, readable prose with actionable takeaways.
            </li>
          </ul>
        </section>

        {/* Section 7: Our Approach to Pet Health Information */}
        <section id="pet-health-approach" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <ShieldCheck className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Our Approach to Pet Health Information
          </h2>
          <p>
            We take a responsible, balanced view regarding online health resources. {settings.companyName} serves strictly as an educational platform and companion planning resource.
          </p>
          <p>
            We never attempt to diagnose medical conditions or prescribe treatments online. We explicitly urge all users to consult licensed veterinary doctors for any health concerns, sudden behavioral changes, or medical emergencies. Our health tools are designed to prepare pet owners with well-organized logs and accurate baseline data to share directly with their veterinarian during clinic visits.
          </p>
        </section>

        {/* Section 8: AI Tools at FurTools */}
        <section id="ai-tools" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Cpu className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            AI Tools at {settings.companyName}
          </h2>
          <p>
            {settings.companyName} integrates modern artificial intelligence technologies to assist pet owners in exploring care advice, generating localized pet names, and receiving instant pet care tips.
          </p>
          <p>
            Our <Link to="/ai" className="text-primary hover:underline">AI Pet Assistants</Link> are trained to deliver helpful general guidance. However, we strictly guard AI features with boundaries: AI engines do not perform veterinary diagnoses, cannot evaluate physical symptoms, and must never replace human clinical judgment. We continuously refine AI prompts to enforce safety disclaimers whenever medical or toxic exposure queries arise.
          </p>
        </section>

        {/* Section 9: Accuracy and Limitations */}
        <section id="accuracy-and-limitations" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Sparkles className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Accuracy and Limitations
          </h2>
          <p>
            While every effort is made to maintain mathematical and factual precision, calculators and algorithms yield general approximations. Individual pet variables—such as neuter status, activity level, metabolic variance, underlying health conditions, and environmental factors—can significantly alter actual daily requirements.
          </p>
          <p>
            Results generated by {settings.companyName} should serve as educated reference points rather than strict medical mandates. For complete legal details, please read our <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link to="/disclaimer" className="text-primary hover:underline">Disclaimer</Link>.
          </p>
        </section>

        {/* Section 10: Future Vision */}
        <section id="future-vision" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Target className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Future Vision
          </h2>
          <p>
            We are actively expanding {settings.companyName} into a 300+ tool directory spanning canine, feline, avian, small mammal, reptile, and equine species.
          </p>
          <p>
            Our roadmap includes enhanced offline progressive web application (PWA) capabilities, expanded multi-language localizations, comprehensive pet health export files for veterinary visits, and customizable reminders for medication and vaccination care.
          </p>
        </section>

        {/* Why People Love FurTools */}
        <section id="why-people-love-furtools" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Sparkles className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Why Pet Parents Love {settings.companyName}
          </h2>
          <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <Gift className="mb-3 size-10 rounded-xl bg-primary/10 p-2 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Everything is free.</strong> All 245+ tools, guides, and reviews are free to use — no subscription, no paywall hiding the answer.
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <MousePointerClick className="mb-3 size-10 rounded-xl bg-sage/15 p-2 text-sage" />
              <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">No login needed.</strong> Open a tool, enter your pet&apos;s details, get your answer. That&apos;s it. (An account only exists if you want to save your pets and trackers.)
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <Zap className="mb-3 size-10 rounded-xl bg-accent/50 p-2 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Fast, straight answers.</strong> Tools are built to give you the number or the checklist in seconds, in plain language — not a long article you have to dig through.
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
              <ShieldCheck className="mb-3 size-10 rounded-xl bg-primary/10 p-2 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Honest reviews.</strong> Our product reviews are research-based comparisons, clearly labelled as such — we never pretend we tested something we didn&apos;t. Where a review contains affiliate links, we say so openly: as an Amazon Associate I earn from qualifying purchases, at no extra cost to you.
              </p>
            </div>
          </div>
        </section>

        {/* My Promise */}
        <section id="my-promise" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <ShieldCheck className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            My Promise
          </h2>
          <div className="not-prose relative my-6 overflow-hidden rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/10 via-accent/30 to-sage/20 px-6 py-6 shadow-sm sm:px-8">
            <PawPrint aria-hidden className="absolute -bottom-4 -right-4 size-20 rotate-12 text-primary/10" />
            <p className="relative text-base leading-relaxed text-foreground sm:text-lg">
            My promise is simple: {settings.companyName}&apos;s tools will stay free and usable without a login, the information here will stay clear and honest, and when we don&apos;t know something for sure, we will say so instead of guessing. Your pet&apos;s health always comes before a click — which is why our guides point you to your veterinarian whenever a question needs a professional, not a website.
            </p>
          </div>
        </section>

        {/* Thank You */}
        <section id="thank-you" className="mt-12 scroll-mt-20">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            <Heart className="size-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
            Thank You
          </h2>
          <p>
            Thank you for trusting {settings.companyName} with a small part of your pet&apos;s care. Every visit, every tool you use, and every suggestion you send helps this little project grow into something more useful for pet parents everywhere. Give your furry friend a scratch behind the ears from us.
          </p>
          <p className="font-display text-lg italic">
            — <strong>Firoz Khan</strong>, founder of {settings.companyName}
          </p>
        </section>

        {/* Section 11: Contact Us */}
        <section id="contact-us" className="mt-12 border-t border-border/60 pt-8 scroll-mt-20">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Contact Us
          </h2>
          <p>
            We value your feedback, tool suggestions, content corrections, and partnership inquiries. If you have questions or want to request a new feature, visit our dedicated <Link to="/contact" className="text-primary font-medium hover:underline">Contact Page</Link> or reach out directly to our support team at <a href={`mailto:${settings.supportEmail}`} className="text-primary hover:underline">{settings.supportEmail}</a>.
          </p>
        </section>
      </div>

      {/* FAQ Component */}
      <div className="mt-16 border-t border-border/60 pt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground mb-6">
          Frequently Asked Questions About {settings.companyName}
        </h2>
        <Faq
          items={[
            {
              q: `Are ${settings.companyName} calculators free to use?`,
              a: `Yes, 100% of our core calculators, breed databases, and planning tools are completely free to access without any subscription requirements.`,
            },
            {
              q: `Does ${settings.companyName} sell my pet's personal data?`,
              a: `No. We do not sell, rent, or trade user data. Most calculator inputs run locally inside your web browser.`,
            },
            {
              q: `Can ${settings.companyName} replace my veterinarian?`,
              a: `No. Our tools provide general educational estimates and guidelines. They do not replace professional veterinary diagnosis, advice, or treatment.`,
            },
            {
              q: `How can I suggest a new pet tool or report an error?`,
              a: `You can send feature suggestions, bug reports, or content corrections anytime using our Contact page.`,
            },
          ]}
        />
      </div>
    </div>
  );
}
