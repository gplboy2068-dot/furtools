// DB-only blog post fixes (audit batch 09, 2026-12-03).
//
// These 12 posts exist ONLY in D1 — they have no entry in STATIC_BLOG_POSTS,
// so the "Sync built-in posts" button can never fix them. Each record holds
// the prepared repair for one post: 6 FAQs for the `faqs` column (verbatim
// copies of the in-content FAQ section where one exists, otherwise written
// from the post's own content), an optional markdown block appended to the
// end of the content (Sources + vet-disclaimer footer), optional exact
// string replacements for unsourced claims, and an optional honest retitle.
//
// Applied by the admin-only endpoint POST /api/admin/blog/db-only-fix
// (src/server.ts) via the /admin/db-only-fixes page. The endpoint applies
// replacements only when the `from` text is still present (otherwise it
// reports already-applied / conflict), skips the append when the disclaimer
// is already there, and always (re)writes the faqs array — so re-applying a
// fix is safe. Generated from live 2026-12-03 API content by
// blog-audit-2026-12/db-only/build_fixes.py — do not hand-edit; regenerate.

export interface DbOnlyBlogFixFaq {
  q: string;
  a: string;
}

export interface DbOnlyBlogFix {
  slug: string;
  /** Retitle (only set when the current title is dishonest). */
  title?: string;
  /** 6 FAQs, written to the blog_posts.faqs column (JSON). */
  faqs: DbOnlyBlogFixFaq[];
  /** Markdown appended to the end of the content (Sources + disclaimer). */
  appendContent?: string;
  /** Exact string replacements applied to the live D1 content. */
  replaceContent?: { from: string; to: string }[];
}

export const DB_ONLY_BLOG_FIXES: DbOnlyBlogFix[] = [
  {
    "slug": "best-puppy-food-2026",
    "faqs": [
      {
        "q": "How long should my puppy stay on puppy food?",
        "a": "About 12 months for small and medium breeds; 18–24 months for large and giant breeds, which mature more slowly. Switch to adult food gradually over 7–10 days. Your vet can confirm timing at a wellness check."
      },
      {
        "q": "Is expensive puppy food actually better?",
        "a": "Not necessarily — price tracks marketing budget more reliably than nutrition. A mid-priced food from a WSAVA-credible manufacturer with feeding-trial data beats a luxury boutique bag with no nutritionist on staff. Judge the company and the AAFCO statement, not the price tag."
      },
      {
        "q": "Can puppies eat adult dog food?",
        "a": "Not as their main diet — adult formulas do not meet growth requirements for protein, fat, calcium, and calories. The odd stolen bite is harmless, but a puppy raised on adult food risks developmental deficiencies."
      },
      {
        "q": "Should I feed my large-breed puppy large-breed puppy food?",
        "a": "Yes, if expected adult weight is over roughly 25 kg. These formulas control calcium, phosphorus, and calories for slow, steady skeletal growth, reducing developmental orthopaedic disease risk. Never add calcium supplements on top."
      },
      {
        "q": "Are grain-free diets safe for puppies?",
        "a": "Most veterinary nutritionists advise against them without a vet's direction, given the FDA's investigation into grain-free, legume-heavy diets and DCM. Unless your vet diagnoses a genuine (and uncommon) grain allergy, choose grain-inclusive."
      },
      {
        "q": "My puppy will not eat the new food. What should I do?",
        "a": "First rule out illness — refusing all food beyond 12–24 hours, or lethargy, needs a prompt vet visit. If the puppy is bright but fussy, try warming the food slightly or a spoonful of wet food as a topper. Offer meals for 15–20 minutes, then remove until next time; avoid endless topper negotiations. Healthy puppies rarely hold out long. ---"
      }
    ],
    "title": "How to Choose Puppy Food: Vet-Backed Buying Guide"
  },
  {
    "slug": "cat-litter-box-location",
    "faqs": [
      {
        "q": "How many litter boxes should I have for my cats?",
        "a": "One box per cat, plus one extra — 1 cat = 2 boxes, 2 cats = 3 boxes, 3 cats = 4 boxes."
      },
      {
        "q": "Should all my litter boxes be in the same room?",
        "a": "No — boxes must be in different locations, not side by side. Three boxes in one laundry room count as one location in the cat's mind, so spread boxes across the rooms and floors the cat actually uses."
      },
      {
        "q": "Why does my cat avoid the litter box in the laundry room?",
        "a": "Washers and dryers startle cats mid-squat, and one scare can create a lasting location aversion. Choose predictable, low-noise spots like a bathroom corner or a quiet bedroom nook, and add a second box elsewhere so one scare doesn't strand the cat box-less."
      },
      {
        "q": "Can I put the litter box next to my cat's food and water?",
        "a": "No — cats are hardwired to keep feeding and elimination areas far apart. Keep food and water and boxes in different areas, ideally different rooms, and at minimum across the room and out of the cat's line of sight while eating."
      },
      {
        "q": "My cat suddenly stopped using the litter box — is it a location problem?",
        "a": "Not necessarily. A cat that reliably used a well-placed box and suddenly doesn't may be signaling pain, not preference. Straining, crying in the box, blood, or very frequent small urinations are medical signals — and in male cats a urethral blockage can turn fatal within a day or two, so the vet visit comes before the location audit."
      },
      {
        "q": "How do I move a litter box to a better spot?",
        "a": "Shift it a few feet per day toward the target. For big moves, run the old and new boxes in parallel for a week and remove the old one only once the new spot has a track record."
      }
    ],
    "appendContent": "---\n\n**Sources and further reading:**\n\n- American Association of Feline Practitioners (AAFP) — Feline Environmental Needs Guidelines: https://catvets.com/guidelines/environmental-needs-guidelines\n- ASPCA — Pet care guidance: https://www.aspca.org/pet-care/general-pet-care\n\n*This article is for informational purposes only and is not a substitute for professional veterinary advice. If your cat strains to urinate, cries in the litter box, passes blood, or suddenly stops using a well-placed box, contact your veterinarian promptly.*"
  },
  {
    "slug": "cat-scratching-furniture-stop",
    "faqs": [
      {
        "q": "Why does my cat scratch the furniture even though it has a scratching post?",
        "a": "Almost always, one of three mismatches: the post is in the wrong place (tucked in a corner while the cat wants to mark a high-traffic spot), it's too short or wobbly, or it's the wrong texture. Watch one scratching session — the angle and surface your cat chooses tells you exactly what to buy. Move the post right next to the targeted furniture, matching its orientation, and most cats switch over within weeks."
      },
      {
        "q": "What smells stop cats from scratching furniture?",
        "a": "Many cats dislike citrus scents, which is why cat-safe citrus deterrent sprays are sold for this purpose. Use only products explicitly labelled safe for cats and reapply often — the scent fades quickly. Never apply essential oils directly; many are toxic to cats. And a spray alone won't work unless a good scratching post sits right beside the sprayed spot."
      },
      {
        "q": "Do soft nail caps really work for cats?",
        "a": "They work as a damage-limiter, not a trainer. The vinyl caps cover each claw so scratching doesn't shred fabric, and they fall off naturally in 4–6 weeks as the nail sheds. They don't teach the cat to use a post, some cats chew them off, and they need monitoring for fit. Think of them as furniture insurance during the 6–8 weeks you're building the scratching-post habit."
      },
      {
        "q": "Is declawing a good way to stop scratching?",
        "a": "No — and most vets will tell you the same. Declawing amputates the last bone of each toe, risks chronic pain and lameness, and frequently causes new problems like biting and litter-box avoidance. It's banned or restricted in many places for good reason. Trimming, nail caps, a proper scratcher, and deterrents solve the furniture problem without surgery."
      },
      {
        "q": "How do I protect a leather sofa from cat scratches?",
        "a": "Leather shows every mark, so act during the training weeks: keep nails trimmed every 2–3 weeks, put a tall scratcher beside the most-attacked corner, and apply double-sided furniture tape or clear vinyl scratch guards to the targeted areas. Leather conditioner can minimise light surface marks, but deep punctures are permanent — prevention during training matters most."
      },
      {
        "q": "How often should I trim my cat's claws?",
        "a": "Every 2–3 weeks for most indoor cats. Snip only the sharp, curved tip, staying well clear of the pink quick inside the nail. On dark nails where you can't see the quick, take tiny slivers and stop at the first hint of a greyish-pink oval in the cross-section. Short, calm sessions with a treat per paw beat one long wrestling match — and if your cat won't tolerate it, your vet or groomer can do it in minutes."
      }
    ],
    "appendContent": "---\n\n**Sources and further reading:**\n\n- ASPCA — Pet care guidance: https://www.aspca.org/pet-care/general-pet-care\n\n*This article is for informational purposes only and is not a substitute for professional veterinary or behavioural advice. If your cat's scratching changes suddenly, or comes with limping, swelling, or signs of pain, contact your veterinarian promptly.*"
  },
  {
    "slug": "dog-ear-infection-signs",
    "faqs": [
      {
        "q": "What are the signs of a dog ear infection?",
        "a": "Head shaking, ear scratching, a bad smell, redness and discharge are the classic signs — if you see several together, book a vet visit rather than waiting."
      },
      {
        "q": "What causes ear infections in dogs?",
        "a": "Most often an underlying problem, most commonly allergies — bacteria and yeast are usually secondary invaders that overgrow once the ear is inflamed. Moisture, ear mites, grass seeds, wax build-up, hormonal disease and over-cleaning can also play a role."
      },
      {
        "q": "Can I tell a yeast infection from a bacterial one by looking?",
        "a": "No — you cannot reliably tell them apart by looking. Your vet checks a swab under the microscope (ear cytology) to choose the right drops."
      },
      {
        "q": "What can I safely do at home for my dog's ear infection?",
        "a": "Book the vet appointment first, stop the scratching (a cone collar can help), keep the ear dry, and clean only if your vet has shown you how, with a vet-approved cleaner. Never put vinegar, hydrogen peroxide, rubbing alcohol, essential oils or cotton buds into an infected ear, and never use leftover prescription drops."
      },
      {
        "q": "How long does a dog ear infection take to heal?",
        "a": "A simple outer ear infection usually starts improving within a few days of the right drops and clears in one to two weeks — but always finish the full course and go to the recheck, since stopping early is the most common reason infections come back."
      },
      {
        "q": "When should I call the vet urgently about my dog's ear?",
        "a": "The same day for a head tilt, circling, loss of balance, rapid eye flicking, a drooping face, hearing changes, severe pain, a swollen-shut canal, bloody or pus-like discharge, or no improvement after a few days of treatment."
      }
    ],
    "replaceContent": [
      {
        "from": "It is one of the most common reasons dogs visit the vet — roughly one in five dogs develops one each year.",
        "to": "It is one of the most common reasons dogs visit the vet."
      },
      {
        "from": "In one study of 100 dogs with ear infections, allergic skin disease was the main cause in 43. ",
        "to": ""
      }
    ]
  },
  {
    "slug": "dog-fireworks-anxiety",
    "faqs": [
      {
        "q": "Why are dogs so scared of fireworks when other loud noises do not bother them?",
        "a": "Dogs do habituate to predictable sounds like traffic or appliances. Fireworks are different: random timing, extreme intensity (up to 175 dB), high-frequency components dogs hear but we cannot, plus flashes, smoke smell, and ground vibration. The randomness prevents habituation, so every blast triggers a fresh startle. Sound-sensitive breeds — Labradors, Beagles, Border Collies, and herding breeds generally — react most strongly."
      },
      {
        "q": "How can I calm my dog during Diwali fireworks right now?",
        "a": "If the noise has already started: move them to the quietest interior room, close windows and curtains, put on calming music or the TV, offer a stuffed Kong or lick mat, stay with them, and act calm yourself. Let them hide if they want to. Do not punish them, do not force them outside, and do not start any new medication tonight — anything they have not tried before should wait for a vet-supervised trial."
      },
      {
        "q": "Should I comfort my scared dog, or will that make the fear worse?",
        "a": "Comfort them — calmly. The old advice that comforting \"rewards\" fear has been disproven; Dogs Trust and veterinary behaviourists now advise that calm comfort reduces distress and does not reinforce fear. The key word is *calmly*: steady petting and a soft voice, not frantic fussing that signals there is something to panic about."
      },
      {
        "q": "Do Thundershirts and anxiety wraps actually work?",
        "a": "They help many dogs, though the scientific evidence is moderate rather than strong. Sustained, gentle pressure has a swaddling-like calming effect. Fit snugly (not tight) and let your dog wear it during calm times first, so it is not associated with the scary event. If your dog freezes or panics when it goes on, it is not for them."
      },
      {
        "q": "Is it safe to give my dog sleeping pills or calming tablets for Diwali?",
        "a": "Only on your vet's explicit advice, with a product prescribed or approved for your dog — never human medication, and never another dog's prescription. Many human sleep aids and some older veterinary sedatives are inappropriate for noise anxiety. Any situational anxiolytic must be trialled on a normal day first. If you have not discussed this with your vet already, do not experiment on Diwali night."
      },
      {
        "q": "When should I see a vet about my dog's fireworks fear?",
        "a": "See your vet if fear is getting worse year on year, if your dog injures themselves during episodes (clawing at doors, breaking teeth on crates), if they try to escape, if they refuse food for extended periods, or if distress continues long after the noise stops. Also see your vet if a senior dog suddenly develops noise sensitivity — new-onset fear in older dogs can be linked to pain, hearing changes, or cognitive decline, all of which deserve evaluation."
      }
    ],
    "replaceContent": [
      {
        "from": " — lost-pet reports spike every Diwali.",
        "to": " — a frightened dog that slips out during fireworks can be very hard to find."
      },
      {
        "from": "Every Diwali, shelters are flooded with terrified dogs who bolted through a gate left open \"just for a second.\"",
        "to": "Every Diwali, terrified dogs bolt through gates left open \"just for a second.\""
      }
    ]
  },
  {
    "slug": "dog-heat-cycle-guide",
    "faqs": [
      {
        "q": "How long does a dog stay in heat?",
        "a": "Usually 2 to 3 weeks, sometimes up to 4. Bleeding lasts 7 to 10 days, but fertility often continues after it lightens — keep precautions in place for a full 3 to 4 weeks from the first sign."
      },
      {
        "q": "How long do dogs bleed when in heat?",
        "a": "Most dogs bleed for about 7 to 10 days, during the proestrus stage. Some bleed heavily, others so lightly you barely notice. Bleeding for more than 3 weeks, or very heavy bleeding that soaks through pads quickly, needs a vet check."
      },
      {
        "q": "Can a dog get pregnant on her first heat?",
        "a": "Yes, even though she is still physically immature — and pregnancy at that age carries higher risks for mother and puppies. First heats need the same strict precautions as any other cycle."
      },
      {
        "q": "Can a dog get pregnant after the bleeding stops?",
        "a": "Yes — this is the most common misunderstanding about heat. Fertility peaks during oestrus, when discharge has often lightened to pink or straw-coloured or stopped. A dog can still get pregnant while her vulva is swollen and she is showing receptive behaviour, even with no visible blood."
      },
      {
        "q": "When can I spay my dog after a heat?",
        "a": "Most vets recommend waiting 2 to 3 months after the heat has completely finished, so hormones settle and surgery is safer. Spaying during heat is possible but riskier — confirm timing with your own vet."
      },
      {
        "q": "Should I let my dog have a season before spaying her?",
        "a": "Most dogs do not need one, and spaying before the first heat gives the strongest mammary tumour protection. For large and giant breeds, your vet may advise waiting until maturity. There is no health benefit to having a litter first."
      }
    ]
  },
  {
    "slug": "dog-separation-anxiety-fix",
    "faqs": [
      {
        "q": "How long does it take to fix separation anxiety in dogs?",
        "a": "With consistent daily work, most dogs improve meaningfully within 4 to 8 weeks, and many cases resolve within 2 to 4 months. Severe cases take longer, especially if medication needs time to take effect. Progress is rarely linear — expect setbacks. Consistency predicts success: short daily sessions beat occasional marathons. Zero improvement after 4 to 6 weeks of genuine effort means it is time for a veterinary behaviorist."
      },
      {
        "q": "Should I get a second dog to keep my anxious dog company?",
        "a": "Usually not. A second dog sometimes helps, but the anxious dog often transfers the anxiety or teaches the new dog to be anxious. It is a 10-to-15-year commitment to make because you want another dog, not as a treatment strategy. Trial fostering first and check whether alone-time distress genuinely decreases. For most dogs, independence training is the more reliable path."
      },
      {
        "q": "Is it okay to leave my dog alone for 8 hours while I work?",
        "a": "For a dog with separation anxiety, 8 hours is too long during treatment — every panicked absence can undo progress. Arrange alternatives: daycare some days, a midday walker, work-from-home days, or a trusted friend. For non-anxious dogs, many healthy adults can handle 8 hours with exercise, enrichment, and a midday break, but it is the upper limit — puppies, seniors, and dogs with medical issues need more frequent breaks. Build your dog up to your real schedule gradually."
      },
      {
        "q": "Will crate training make my dog's separation anxiety worse?",
        "a": "It depends on the dog. If your dog loves the crate and settles calmly, crating can be part of the plan. But if your dog panics, drools excessively, or injures themselves escaping, confinement is making things worse — switch to a small dog-proofed room. Never introduce a crate as an anxiety solution for the first time; build it as a positive, voluntary space over weeks first. Check the camera: a dog sleeping peacefully is fine, while one panting, drooling, and clawing is telling you the crate is not helping."
      },
      {
        "q": "Do calming treats, vests, or diffusers actually work?",
        "a": "They can take the edge off mild anxiety, but evidence for them as standalone treatments is weak. Supplements, pheromone diffusers, and pressure wraps have small studies suggesting modest benefits for some dogs and are generally safe — reasonable as part of a broader plan. But none address the underlying panic. Treat them as supporting players, not the main treatment, and check with your vet before adding supplements since some interact with medications."
      },
      {
        "q": "My dog was fine alone for years and suddenly developed anxiety — what changed?",
        "a": "Sudden-onset anxiety deserves a vet visit first. Pain, urinary infections, hearing or vision loss, cognitive dysfunction in seniors, or thyroid issues can all appear as new anxiety. If medical causes are ruled out, look for life changes: a move, a new schedule, a family member leaving, a frightening event experienced alone, or the loss of a companion animal. Once you find the trigger, the same graduated departure protocol applies."
      }
    ]
  },
  {
    "slug": "dog-vomiting-when-to-worry",
    "faqs": [
      {
        "q": "My dog vomits yellow foam in the morning but is fine all day. Should I worry?",
        "a": "This is the classic pattern of bilious vomiting syndrome — bile irritating an empty stomach overnight. For most dogs it's benign, and a small late-evening meal or bedtime snack often resolves it. But if it becomes daily, or if your dog shows other symptoms (weight loss, lethargy, appetite changes), get it checked — chronic bile vomiting can occasionally signal liver or intestinal issues."
      },
      {
        "q": "My dog ate grass and vomited. Is that normal?",
        "a": "Very common. Many dogs eat grass and vomit afterward; contrary to popular belief, most aren't doing it because they're sick — grass simply irritates the stomach lining. An occasional grass-eating episode is usually nothing. Frequent grass eating followed by vomiting, however, can indicate chronic nausea or dietary issues worth discussing with your vet."
      },
      {
        "q": "How long should I wait before calling the vet about vomiting?",
        "a": "For a healthy adult dog with a single episode and no red flags, a 12- to 24-hour watch period with the home-care protocol above is reasonable. Call sooner if vomiting repeats, if any red flag appears, if your dog is a puppy under 16 weeks or a senior, or if you suspect a foreign object or toxin. When you're unsure, calling is never wrong — vets expect these calls."
      },
      {
        "q": "Is it safe to give my dog water right after vomiting?",
        "a": "Yes, but in small amounts and not immediately. Wait 30 to 60 minutes after an episode, then offer a few laps of water or a couple of ice cubes. Small, frequent offerings are much better tolerated than a full bowl, which can trigger another round of vomiting. If your dog can't keep even small sips down, that's a sign to call the vet."
      },
      {
        "q": "My puppy keeps vomiting. Can I wait it out like I would with an adult dog?",
        "a": "No — be much quicker with puppies. Dogs under 16 weeks dehydrate rapidly, and vomiting in puppies can signal parvovirus or intestinal parasites, both of which need prompt treatment. If a young puppy vomits more than once, refuses food or water, or seems lethargic, call your vet the same day."
      },
      {
        "q": "Can stress or anxiety cause my dog to vomit?",
        "a": "Yes. Dogs vomit from excitement, anxiety, car rides, boarding, and household changes more often than owners expect. Stress vomiting is usually a single episode that resolves once the dog calms down, with no other symptoms. If it happens repeatedly in stressful situations, talk to your vet about anxiety management strategies."
      }
    ],
    "appendContent": "---\n\n**Sources and further reading:**\n\n- AVMA — Pet care resources: https://www.avma.org/resources-tools/pet-owners/petcare\n- ASPCA — Pet care guidance: https://www.aspca.org/pet-care/general-pet-care\n\n*This article is for informational purposes only and is not a substitute for professional veterinary advice. If your dog vomits repeatedly, passes blood, shows lethargy or abdominal pain, or is very young or very old, contact your veterinarian promptly.*"
  },
  {
    "slug": "kitten-weaning-guide",
    "faqs": [
      {
        "q": "At what age should I start weaning kittens?",
        "a": "Around three to four weeks, when teeth erupt and kittens show interest in solid food. Most are fully weaned between eight and ten weeks. Never start before three weeks — the digestive system is not ready."
      },
      {
        "q": "Can I give kittens cow's milk?",
        "a": "No. Most kittens cannot digest lactose properly; cow's milk causes diarrhea and is nutritionally inadequate. Use a commercial kitten milk replacer (KMR) — the veterinary-recommended choice."
      },
      {
        "q": "How long does weaning take?",
        "a": "Four to six weeks from first gruel to full independence: gruel at 3–4 weeks, meaningful wet-food eating by 5–6 weeks, fully weaned by 8–10 weeks. Let the slowest kitten set the pace."
      },
      {
        "q": "What if the mother cat rejects her kittens?",
        "a": "Have the mother vet-checked — rejection sometimes signals illness. Meanwhile you become the mother: bottle-feed KMR every 2–3 hours, keep kittens warm, stimulate elimination after feeds, and start gruel at 3–4 weeks. A local rescue's foster coordinator can mentor you through it."
      },
      {
        "q": "When can kittens eat dry food?",
        "a": "Offer kibble softened with warm water around five to six weeks alongside wet food, reducing soaking over one to two weeks. Most crunch dry kibble comfortably by seven to eight weeks. A wet/dry mix is ideal — wet food supports hydration and lifelong urinary health."
      },
      {
        "q": "How do I know my kitten is eating enough?",
        "a": "Weigh daily: healthy kittens gain about 10–15 grams per day and look rounded — ribs felt under a thin fat layer, not seen prominently. Steady gain plus warm, playful, active behavior means feeding is on track. ---"
      }
    ],
    "replaceContent": [
      {
        "from": "/categories/cat-care",
        "to": "/categories/cats"
      }
    ],
    "appendContent": "---\n\n**Sources and further reading:**\n\n- AAFCO — Dog and Cat Food Nutrient Profiles: https://www.aafco.org\n- American Association of Feline Practitioners (AAFP) — Feline care guidelines: https://catvets.com\n\n*This article is for informational purposes only and is not a substitute for professional veterinary advice. If a kitten stops gaining weight, refuses food, becomes lethargic, or shows any sign of illness, contact your veterinarian promptly.*"
  },
  {
    "slug": "puppy-biting-stop",
    "faqs": [
      {
        "q": "Why does my puppy bite so much?",
        "a": "Puppy biting is normal developmental behaviour — puppies explore with their mouths, learn bite inhibition through play, and chew to soothe sore gums while teething. Overtired, overexcited and under-enriched puppies bite far more."
      },
      {
        "q": "How do I stop my puppy biting my hands?",
        "a": "The moment teeth touch skin, go still and calm, withdraw attention for 10 to 20 seconds, then restart play with a toy. Repeat every single time — biting must make the fun stop, and gentle play must make it continue."
      },
      {
        "q": "When do puppies stop biting?",
        "a": "Most puppies improve a great deal between five and six months, and biting is usually much less intense by eight months, provided everyone in the household responds the same way, every time."
      },
      {
        "q": "How do I stop my puppy biting ankles and feet?",
        "a": "Stop walking immediately, stand still with arms folded, and wait — walking on rewards the chase. Once the puppy lets go, redirect to a toy or scatter a few treats away from your feet, then move calmly."
      },
      {
        "q": "Is puppy biting aggression?",
        "a": "In the vast majority of puppies, no — play biting comes with loose, wiggly body language. Be concerned if you see a stiff, frozen body, hard staring, growling, snapping with intent to injure, or biting that breaks skin repeatedly and escalates."
      },
      {
        "q": "When should I get help for puppy biting?",
        "a": "Get help promptly if biting is hard, stiff-bodied, growly, unprovoked, or still severe after six months — talk to your vet first to rule out pain, then to a certified trainer or veterinary behaviourist."
      }
    ]
  },
  {
    "slug": "puppy-first-week-home",
    "faqs": [
      {
        "q": "When should my puppy first see the vet?",
        "a": "Schedule the first veterinary appointment within 48–72 hours of bringing your puppy home — even if the breeder or shelter says the puppy \"just saw a vet\"."
      },
      {
        "q": "How much sleep does a puppy need in the first week?",
        "a": "Young puppies need 18–20 hours of sleep per day — enforce crate naps every 1–2 hours of wake time, since an overtired puppy is a biting, zooming, un-trainable puppy."
      },
      {
        "q": "How do I survive the first nights with a new puppy?",
        "a": "Keep the crate next to your bed, take a boring late potty trip, and expect 1–2 overnight potty breaks — a puppy can hold it roughly one hour per month of age, plus one. If the puppy cries, wait 2–5 minutes, then take them out for a boring potty trip; never punish crying."
      },
      {
        "q": "How do I switch my puppy to a new food?",
        "a": "Feed 100% of the food the puppy was eating for days 1–3, then mix 75% old food with 25% new food on days 4–6, moving to 50/50, then 25/75, then 100% new food by days 7–10 — backing up a step if stools soften."
      },
      {
        "q": "Can I socialize my puppy before vaccinations are finished?",
        "a": "Yes — the socialization window (roughly 3 to 14 weeks) closes before the vaccination series is complete. Use smart, low-risk exposure: carry your puppy through different environments, invite calm vaccinated adult dogs over, and avoid dog parks, pet-store floors and communal water bowls until your vet clears wider exposure."
      },
      {
        "q": "How much exercise does an 8-week-old puppy need?",
        "a": "A widely cited guideline is 5 minutes of structured exercise per month of age, twice daily — about 10 minutes twice a day for an 8-week-old. Mental exercise counts double: short training sessions, snuffle mats and puzzle feeders tire a puppy out faster and more safely than long walks."
      }
    ],
    "appendContent": "---\n\n**Sources and further reading:**\n\n- ASPCA — Pet care guidance: https://www.aspca.org/pet-care/general-pet-care\n- American Veterinary Society of Animal Behavior (AVSAB) — Position statements on puppy socialization and training: https://avsab.org\n- WSAVA — Vaccination Guidelines: https://wsava.org\n- AAFCO — Dog and Cat Food Nutrient Profiles: https://www.aafco.org\n\n*This article is for informational purposes only and is not a substitute for professional veterinary advice. If your puppy shows lethargy, vomiting, diarrhea, refusal to drink, or breathing difficulty, contact your veterinarian promptly.*"
  },
  {
    "slug": "senior-cat-care-checklist",
    "faqs": [
      {
        "q": "What age is a cat considered a senior?",
        "a": "Most vets consider cats senior from around age 11, and geriatric from 15. Screening usually starts earlier, at age 7 to 10, and steps up to every six months from age 11 onwards. Breed, size and health history shift the exact timing, so use your vet's judgement for your individual cat."
      },
      {
        "q": "How often should a senior cat go to the vet?",
        "a": "Twice a year is the standard recommendation for cats aged 11 and over, with bloodwork, urinalysis, blood-pressure measurement and a dental check at each visit. Cats with a diagnosed condition such as kidney disease or hyperthyroidism may need rechecks every three to six months — your vet will set the interval."
      },
      {
        "q": "What should I feed my senior cat?",
        "a": "A high-quality, easily digestible food with enough protein to protect muscle, plenty of moisture (wet food helps), and calories matched to your cat's weight — some seniors need fewer calories as they slow down, while cats over 12 often need more to avoid weight loss. Prescription diets for kidney disease, diabetes or thyroid problems should only be used on veterinary advice. Change foods gradually over a week to avoid stomach upsets."
      },
      {
        "q": "What are the first signs of kidney disease in older cats?",
        "a": "The earliest signs are usually increased thirst and larger urine volumes, gradual weight loss, a duller coat, reduced appetite and occasional vomiting. They are easy to miss because they creep in slowly, which is why six-monthly bloodwork including SDMA and a urine test are so valuable — they can show kidney changes before you notice symptoms at home."
      },
      {
        "q": "How do I know if my senior cat has arthritis?",
        "a": "Cats rarely limp obviously. Look instead for hesitation before jumping, jumping lower or in stages, stiffness after sleeping, sleeping more and playing less, a matted coat from reduced grooming, and reluctance to use stairs or a high-sided litter box. If you notice several of these, ask your vet for a pain assessment — modern pain relief can transform an arthritic cat's comfort."
      },
      {
        "q": "Why is my older cat drinking so much water?",
        "a": "Drinking noticeably more than usual is one of the most important warning signs in a senior cat. The common causes — kidney disease, diabetes and hyperthyroidism — all need veterinary testing to tell apart, because their treatments are completely different. Book a vet visit promptly, and note when the change started and whether urination has increased too."
      }
    ]
  }
];

export const DB_ONLY_BLOG_FIX_SLUGS: string[] = DB_ONLY_BLOG_FIXES.map((f) => f.slug);
