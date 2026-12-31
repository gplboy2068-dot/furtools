// Deep-content overrides for /foods pages (user order 30 Dec 2026: food pages
// were thin — ~106 words and 2 FAQs — deepen 10/day from 31 Dec with real, verified content).
//
// Why overrides instead of D1 writes: the foods rows live in D1 and the only
// write route is the admin-session generic table endpoint, which needs the
// owner's interactive sign-in. These overrides are merged over the D1 row in
// src/lib/d1.ts (getDbFoods / getDbFoodBySlug), so /api/foods, the foods index
// and every SSR food page serve the deep content, while D1 keeps the base row
// (name, category, image). Progress rule: a food counts as updated when
// /api/foods shows faqs.length >= 6.
//
// Every safety/toxin/portion claim below was checked against ASPCA Animal
// Poison Control, Pet Poison Helpline, AKC, Cornell or another veterinary
// source before publishing (sources logged in the run log). Species with no
// reliable source are rated "unknown", never guessed.

export interface FoodContentOverride {
  species_safety: Record<string, string>;
  short_answer: string;
  benefits: string;
  risks: string;
  symptoms: string;
  vet_advice: string;
  alternatives: string[];
  related_food_slugs: string[];
  faqs: { question: string; answer: string }[];
}

export const FOOD_CONTENT_OVERRIDES: Record<string, FoodContentOverride> = {
  "burdock-root": {
    species_safety: {
      dog: "moderation",
      cat: "unknown",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unsafe",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Burdock root is not toxic to dogs and can be fed in small amounts, cooked and plain. Its inulin fibre is prebiotic, but that same fibre ferments in the gut, so too much — or a big first serving — commonly means gas and loose stools. For cats there is no reliable safety data, so it is best skipped rather than offered as a treat.",
    benefits:
      "Burdock root (the gobo root used in Japanese cooking) is unusually rich in inulin, a soluble prebiotic fibre that feeds beneficial gut bacteria, alongside insoluble fibre, potassium, magnesium and antioxidant polyphenols. For a dog that tolerates it, a little cooked burdock adds gut-friendly fibre and bulk to the bowl for very few calories. It is a supplement-style extra, not a food dogs need: canine research on burdock is limited, so treat any benefit as modest and general rather than medicinal, and never use it to try to treat a skin, liver or digestive condition at home.",
    risks:
      "The root itself is not a poison for dogs; the real risks sit around it. Raw burdock is very hard and fibrous, so it is difficult to chew and digest, and long pieces can be swallowed whole. The inulin ferments quickly, which is why unaccustomed dogs get gas, cramping and diarrhoea. Burdock is traditionally considered a mild diuretic and may affect blood sugar, so dogs on heart, blood-pressure or diabetes medication should not get it without a vet's approval, and it should be avoided in pregnancy. Wild or foraged roots are a separate hazard: burdock is easily confused with toxic lookalikes such as foxglove and cocklebur, may carry pesticide spray, and the plant's hooked burrs tangle in coats and can embed in tongues, gums and eyes. Only ever use clean, store-bought root sold as food.",
    symptoms:
      "From eating too much, or raw root: gas, bloating, stomach rumbling, loose stools or diarrhoea, occasionally vomiting, usually within a few hours and settling within a day once it is stopped. Constipation is also possible if a large amount of dry, fibrous root is eaten without enough water. Signs that need a vet the same day are repeated vomiting, diarrhoea lasting more than 24 hours, a hard swollen belly, gagging after swallowing a long piece, or drooling and pawing at the mouth after contact with burrs.",
    vet_advice:
      "How to serve: peel store-bought root, cook it plain until tender (steamed or boiled, no salt, soy sauce, sugar, oil or spices — kinpira gobo and tempura are not dog food), chop it finely and mix a little into food. There is no established serving size, so start tiny: about a teaspoon of cooked, chopped root for a small dog and a tablespoon for a large dog, once or twice a week at most, and only increase slowly if stools stay normal. Keep all treats, burdock included, within roughly 10% of daily calories. Skip it for puppies, pregnant dogs, and any dog with a sensitive stomach, kidney disease or medication for heart disease or diabetes unless your vet says otherwise. Mild gas after a first taste needs no treatment — just stop or cut back.",
    alternatives: ["Carrot", "Parsnip", "Sweet Potato"],
    related_food_slugs: ["carrot", "parsnip", "salsify", "dandelion-root"],
    faqs: [
      {
        question: "Can dogs eat burdock root?",
        answer:
          "Yes — cooked, plain and in small amounts. Burdock root is not toxic to dogs, but its inulin fibre ferments in the gut, so start with a teaspoon to a tablespoon depending on size and watch for gas or loose stools before offering it again.",
      },
      {
        question: "Can cats eat burdock root?",
        answer:
          "There is no reliable safety data for cats, and cats gain nothing from a fibrous root vegetable, so we rate it unknown and recommend skipping it. A cat that nibbles a tiny piece of cooked burdock is unlikely to be poisoned, but do not offer it as a treat.",
      },
      {
        question: "Is raw burdock root safe for dogs?",
        answer:
          "No — raw burdock is very hard, difficult to digest and easy to swallow in long pieces. Always peel it, cook it plain until tender and chop it finely before mixing a small amount into your dog's food.",
      },
      {
        question: "How much burdock root can I give my dog?",
        answer:
          "No official serving size exists. A cautious starting point is about a teaspoon of cooked, chopped root for a small dog and a tablespoon for a large dog, once or twice a week, keeping all treats within about 10% of daily calories.",
      },
      {
        question: "Can puppies eat burdock root?",
        answer:
          "It is best avoided for puppies. Their digestive systems are still maturing, the fermentable fibre can easily cause gas and diarrhoea, and puppies need a complete puppy diet rather than herbal extras. Ask your vet before adding any supplement-style food.",
      },
      {
        question: "My dog ate burdock from the garden — what should I do?",
        answer:
          "Check what was actually eaten. A little true burdock root usually means gas or loose stools at most, but burdock is confused with toxic foxglove and cocklebur, and its burrs can embed in the mouth and eyes. If you are unsure of the plant, or see drooling, pawing or vomiting, call your vet the same day.",
      },
    ],
  },

  chocolate: {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "unsafe",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Chocolate is toxic to dogs and cats and must never be fed as a treat. It contains theobromine and caffeine, stimulants pets clear far more slowly than people, which overstimulate the heart and nervous system. The darker the chocolate, the more dangerous it is — cocoa powder and baker's chocolate are the worst, and even milk chocolate can seriously poison a small dog.",
    benefits:
      "None for pets. Whatever antioxidants chocolate offers people, the theobromine and caffeine make it a poison for dogs, cats and most other companion animals, and its fat and sugar add a pancreatitis and stomach-upset risk on top. There is no amount worth feeding on purpose and no nutritional gap chocolate fills. If you want a chocolate-style treat, use a product made for dogs with carob instead — and still check the label, because some 'dog chocolate' and human sweets contain xylitol, which is separately deadly to dogs.",
    risks:
      "The toxins are methylxanthines — mainly theobromine, plus caffeine. Dogs metabolise theobromine very slowly, so it builds up and stimulates the central nervous system and heart: mild signs are reported around 20 mg of methylxanthines per kg of body weight, heart effects around 40–50 mg/kg and seizures above 60 mg/kg (AKC/ASPCA figures). Concentration varies hugely by type: cocoa powder is highest, then unsweetened baker's chocolate, semisweet and dark chocolate, then milk chocolate; white chocolate has very little theobromine but is high in fat. Roughly one ounce of milk chocolate per pound of body weight is a potentially lethal dose, and far less baker's chocolate can kill — so a single square of baking chocolate can be worse than a whole milk bar. Small dogs, puppies and pets with heart disease are at greatest risk, and cats, though less likely to seek chocolate out, are poisoned by the same compounds. Wrappers and cocoa-bean mulch in the garden are additional hazards.",
    symptoms:
      "Signs usually appear within 6–12 hours of eating chocolate, sometimes sooner, and can last up to 72 hours in severe cases. Early: vomiting, diarrhoea, increased thirst and urination, restlessness, panting and hyperactivity. As it progresses: fast or irregular heartbeat, high blood pressure, muscle tremors, incoordination, fever and agitation. Severe poisoning causes seizures, collapse, coma and death from heart arrhythmia or respiratory failure. Because the high fat content can inflame the pancreas, pancreatitis signs — vomiting, belly pain, refusing food — can appear 24–72 hours later even if the stimulant signs settle.",
    vet_advice:
      "If your pet eats any chocolate, act immediately — do not wait for symptoms, because treatment works best before the toxin is absorbed. Note the type of chocolate, roughly how much is missing, when it happened and your pet's weight, keep the wrapper, and call your vet, an emergency clinic, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) for advice. Never make your pet vomit at home, and do not give hydrogen peroxide, milk, oil or activated charcoal unless a veterinary professional tells you to — home remedies can cause aspiration and delay real treatment. At the clinic, vets may induce vomiting safely, give activated charcoal, IV fluids and heart monitoring, and treat tremors, seizures or arrhythmias. Store chocolate, cocoa powder and baking supplies in closed cupboards, and warn guests and children never to share.",
    alternatives: ["Carrot", "Apple", "Blueberries"],
    related_food_slugs: [
      "chocolate-dark-milk",
      "coffee-caffeine",
      "xylitol-birch-sugar",
      "grapes-raisins",
    ],
    faqs: [
      {
        question: "Can dogs eat chocolate?",
        answer:
          "No — never. Chocolate contains theobromine and caffeine, which dogs clear very slowly; they overstimulate the heart and nervous system and can cause tremors, seizures and death. There is no safe amount to feed on purpose, whatever the type.",
      },
      {
        question: "Can cats eat chocolate?",
        answer:
          "No. Cats are poisoned by the same theobromine and caffeine as dogs, and their small size means a little goes a long way. Cats rarely seek chocolate out, but chocolate milk, desserts and cocoa should still be kept away from them.",
      },
      {
        question: "How much chocolate is toxic to a dog?",
        answer:
          "It depends on the type and your dog's weight. Mild signs start around 20 mg of methylxanthines per kg, heart effects around 40–50 mg/kg and seizures above 60 mg/kg. Roughly an ounce of milk chocolate per pound of body weight can be lethal, and far less baker's chocolate or cocoa powder.",
      },
      {
        question: "Is white chocolate safe for dogs?",
        answer:
          "White chocolate has very little theobromine, so classic chocolate poisoning is unlikely — but it is still not safe. Its high fat and sugar can cause vomiting, diarrhoea and pancreatitis. If your dog eats a concerning amount, call your vet for advice.",
      },
      {
        question: "My dog ate chocolate — what should I do?",
        answer:
          "Call your vet or a poison helpline immediately, even if your dog seems fine; signs can take 6–12 hours. Note the type, amount, time and your dog's weight and keep the wrapper. Do not induce vomiting at home unless a vet tells you to.",
      },
      {
        question: "Can puppies eat chocolate?",
        answer:
          "Absolutely not. Puppies are small, so even a small piece of dark or baker's chocolate is a large dose per kilogram, and they are more likely to scavenge dropped food. Keep all chocolate and cocoa out of reach and call a vet at once after any exposure.",
      },
    ],
  },

  "grapes-raisins": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "moderation",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "unknown",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Grapes, raisins, sultanas and currants are dangerous for dogs and must never be fed — even a few can cause sudden kidney failure, and no safe amount is known. Tartaric acid in the fruit is the suspected toxin, and its level varies so much between grapes that one dog may react to a handful while another is poisoned by far less. Treat any exposure as an emergency.",
    benefits:
      "None that justify the risk for dogs or cats. Grapes do contain water, fibre and antioxidants for people, but for a dog the same fruit can shut down the kidneys, and every nutrient in it is available from safe foods like blueberries, apple or carrot. Raisins and other dried forms are worse, not better: drying concentrates the fruit, so gram for gram they carry more of the suspected toxin. Do not use grapes or raisins as training treats, and check ingredient lists — they hide in fruitcake, trail mix, stuffing, cookies, cereal and some 'natural' dog treats.",
    risks:
      "Research points to tartaric acid (and its salt, potassium bitartrate, also found in cream of tartar and tamarind) as the likely toxin: dogs cannot process it properly, so it accumulates in the kidney tubules and injures them, causing acute kidney injury that can progress to complete kidney failure. Because tartaric acid content varies widely with the grape variety and ripeness, there is no reliable toxic dose — severe poisoning has followed small amounts, and sensitivity differs between individual dogs. All forms count: red or green, seeded or seedless, fresh, dried, in baked goods, and grape-containing foods; peeling or seeding does not make them safe. Cats and ferrets are treated as at risk too and should never be fed grapes or raisins. Small pets and birds are not known to share the dog's kidney sensitivity, but the sugar load means only tiny occasional amounts at most.",
    symptoms:
      "Some dogs show nothing at first, which is what makes this poisoning treacherous. When signs appear they often start within 6–24 hours: vomiting (sometimes with grape pieces visible), diarrhoea, drooling, loss of appetite, belly pain or swelling, dehydration and lethargy. Over the next 1–3 days, kidney injury can develop: increased thirst and urination at first, then weakness, incoordination, swelling of the legs, trembling or seizures, and finally little or no urine at all as the kidneys fail. Ammonia-smelling breath and mouth ulcers are late signs. A dog that seems recovered after vomiting can still be developing kidney damage, so bloodwork and monitoring matter.",
    vet_advice:
      "If your dog eats grapes, raisins, sultanas, currants or food containing them, call your vet, an emergency clinic, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) immediately — even for one grape, and even if your dog looks completely well. Early decontamination at the clinic, before absorption, gives the best outcome, followed typically by IV fluids and kidney bloodwork monitored over 48–72 hours. Do not make your dog vomit at home or give charcoal, milk or home remedies unless a veterinary professional instructs you. Note roughly how many were eaten and when, and keep the packaging. Prevention is simple: store grapes and raisins in closed containers, keep fruit bowls and lunchboxes out of reach, and make sure everyone in the house knows dogs must never be given them.",
    alternatives: ["Blueberries", "Apple", "Carrot"],
    related_food_slugs: [
      "chocolate",
      "xylitol-birch-sugar",
      "macadamia-nuts",
      "avocado",
    ],
    faqs: [
      {
        question: "Can dogs eat grapes or raisins?",
        answer:
          "No — never. Grapes, raisins, sultanas and currants can cause sudden kidney failure in dogs, no safe amount is known, and poisoning has followed just a few. Keep them out of reach and never use them as treats.",
      },
      {
        question: "Can cats eat grapes or raisins?",
        answer:
          "No. Cats are treated as at risk from the same suspected toxin, tartaric acid, and their small size leaves no margin for error. Never offer grapes or raisins to a cat, and call your vet if one eats them.",
      },
      {
        question: "How many grapes are toxic to a dog?",
        answer:
          "There is no known safe number. Tartaric acid levels vary widely between grapes and dogs differ in sensitivity, so severe kidney injury has followed small amounts. Any exposure — even one grape or raisin — should be treated as an emergency.",
      },
      {
        question: "Are seedless or peeled grapes safe for dogs?",
        answer:
          "No. The suspected toxin, tartaric acid, is in the flesh of the fruit, not just the seeds or skin. Red, green, seeded, seedless, peeled or cooked — all grapes and raisins are dangerous for dogs.",
      },
      {
        question: "My dog ate grapes — what should I do?",
        answer:
          "Call your vet or a poison helpline immediately, even if your dog seems fine; kidney damage can develop silently over 24–72 hours. Note how many were eaten and when, keep the packaging, and do not induce vomiting at home unless a vet tells you to.",
      },
      {
        question: "Can puppies eat grapes or raisins?",
        answer:
          "Never. Puppies are small and curious, so a dropped grape or a raisin from a lunchbox is a bigger dose per kilogram and more likely to be scavenged. Store grapes and raisins in closed containers and teach children not to share them.",
      },
    ],
  },

  onion: {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "unsafe",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "unsafe",
      turtle: "unsafe",
      fish: "unsafe",
    },
    short_answer:
      "Onion is toxic to dogs and cats in every form — raw, cooked, dried or powdered — and must never be fed. Its organosulfur compounds damage red blood cells and can cause haemolytic anaemia, sometimes days after the meal. Cats are more susceptible than dogs, and concentrated onion powder in gravies, soups and baby food is an easy way to poison a pet by accident.",
    benefits:
      "None for pets. Onion does contain fibre, vitamin C and antioxidants for people, but for dogs and cats the same vegetable carries compounds that destroy red blood cells, so there is no health upside to weigh against the risk. Pets do not need onion for flavour either — plain cooked vegetables such as carrot, green beans or pumpkin give them variety safely. Never use onion to 'season' homemade pet food, and be careful with leftovers: a stew that is healthy for you can be a poisoning for your dog.",
    risks:
      "Onion belongs to the Allium family (with garlic, leek, shallot, chives and spring onion). When the plant is chewed or chopped, organosulfur compounds form that are absorbed and metabolised into reactive oxidants. These attack haemoglobin inside red blood cells, forming Heinz bodies; the damaged cells become fragile and are removed by the spleen, producing oxidative haemolytic anaemia and reducing oxygen delivery. Cooking, frying or drying does not destroy the toxins. Cats are more susceptible than dogs because their haemoglobin is more easily oxidised, and certain Japanese dog breeds such as Akitas and Shibas are also more sensitive. Toxicity is dose-dependent and cumulative: repeated small amounts — daily scraps of onion-containing food — can add up, and powdered onion is far more concentrated than fresh, so a spoonful of gravy, stock, soup mix or seasoned meat can carry a meaningful dose for a small pet. All parts of the plant, including the skin and green tops, should be kept away from pets.",
    symptoms:
      "Early signs are gastrointestinal: vomiting, diarrhoea, drooling, loss of appetite and belly pain, sometimes within hours. The dangerous part comes later — red blood cell damage builds over 1–5 days, so anaemia signs may not appear until several days after the meal: lethargy, weakness, pale or yellowed gums, fast breathing or heartbeat, dark or reddish-brown urine, and in severe cases collapse. Because a pet can look normal while anaemia develops, 'he seems fine' the next morning does not clear an onion exposure. Heinz body formation can be present within a day, with the lowest red cell count typically several days later.",
    vet_advice:
      "If your pet eats onion — or food cooked with onion or onion powder — call your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) the same day for advice, especially for cats, small dogs, or anything more than a taste. Tell them roughly how much was eaten, in what form, and your pet's weight. Do not induce vomiting at home unless a veterinary professional tells you to. Vets may decontaminate early exposures, then monitor bloodwork over several days for anaemia, giving fluids, oxygen or a transfusion if red cells fall dangerously. Prevention: never feed leftovers, gravies, stocks or baby food without checking for onion and garlic powder, store onions where pets cannot chew them, and keep compost and bin scraps secured.",
    alternatives: ["Carrot", "Green Beans", "Pumpkin"],
    related_food_slugs: ["garlic", "leek-shallot", "chives"],
    faqs: [
      {
        question: "Can dogs eat onion?",
        answer:
          "No. Onion is toxic to dogs raw, cooked, dried or powdered: its organosulfur compounds damage red blood cells and can cause haemolytic anaemia days later. Never feed onion or food cooked with it, including gravies and leftovers.",
      },
      {
        question: "Can cats eat onion?",
        answer:
          "No — cats are even more susceptible than dogs because their haemoglobin oxidises more easily. A smaller amount can harm a cat, and onion powder hidden in gravy, stock or baby food is a common accidental source. Keep all onion away from cats.",
      },
      {
        question: "Is cooked onion safe for dogs?",
        answer:
          "No. Cooking, frying or drying does not destroy onion's toxic compounds. Cooked onion in stew, fried onion, onion rings and onion powder are all dangerous, and powder is more concentrated than fresh onion gram for gram.",
      },
      {
        question: "How much onion is toxic to a dog or cat?",
        answer:
          "Toxicity depends on the amount relative to body weight, the form eaten and the individual pet, and repeated small amounts can accumulate. There is no amount worth feeding on purpose; after anything more than a taste, call your vet for advice.",
      },
      {
        question: "My dog ate onion — what should I do?",
        answer:
          "Call your vet or a poison helpline the same day, even if your dog seems well — anaemia can develop over 1–5 days. Note how much was eaten, in what form, and your dog's weight. Do not induce vomiting at home unless a vet tells you to.",
      },
      {
        question: "Can puppies or kittens eat onion?",
        answer:
          "Never. Puppies and kittens are small, so a modest amount of onion is a large dose per kilogram, and kittens share the cat's extra sensitivity. Keep onion, seasoned leftovers and gravies well out of reach of young pets.",
      },
    ],
  },

  garlic: {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "unsafe",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "unsafe",
      turtle: "unsafe",
      fish: "unsafe",
    },
    short_answer:
      "Garlic is toxic to dogs and cats and should never be fed — gram for gram it is several times more potent than onion. Its organosulfur compounds damage red blood cells and can cause haemolytic anaemia that appears days later. Despite 'natural flea remedy' claims online, there is no established safe dose for pets, and garlic powder or supplements concentrate the risk.",
    benefits:
      "None that are safe to claim for pets. Garlic is marketed to people for antioxidant and cardiovascular effects, and some pet products and home remedies promote it for fleas or immunity, but veterinary toxicology recognises garlic as an Allium toxin for dogs and cats with no established safe inclusion level. Any unproven benefit is outweighed by the risk of red blood cell damage, especially from concentrated powders, oils and supplement capsules where the dose is hard to judge. If you want to support your pet's health, talk to your vet about proven options instead of adding garlic to food.",
    risks:
      "Garlic is an Allium, like onion, leek and chives, and is commonly described as roughly three to five times more toxic than onion by weight. Crushing or chewing releases organosulfur compounds (allicin and related thiosulfates) that are absorbed and converted to reactive oxidants. These damage haemoglobin, forming Heinz bodies; fragile red blood cells are then removed from circulation, causing oxidative haemolytic anaemia and reduced oxygen delivery. Cats are more susceptible than dogs, and Akitas, Shibas and some other Japanese breeds are more sensitive too. Cooking does not make garlic safe, and dried or powdered garlic is far more concentrated than fresh cloves, so garlic bread, seasoned meat, sauces, stock and 'garlic and herb' leftovers can carry a significant dose. Toxicity is cumulative: small daily amounts in food or supplements can build up oxidative damage even if no single meal looks dramatic.",
    symptoms:
      "Stomach signs may come first — vomiting, diarrhoea, drooling, loss of appetite and belly pain. The serious signs are delayed: as red blood cells are destroyed over 1–5 days, pets develop lethargy, weakness, pale or yellowed gums, rapid breathing or heartbeat, dark or reddish-brown urine, and in severe anaemia, collapse. A pet can appear normal for a day or two after eating garlic while Heinz bodies form and the red cell count falls, with the lowest point typically several days after exposure. That delay is why garlic poisoning is often missed until the pet is already anaemic.",
    vet_advice:
      "If your pet eats garlic, garlic powder, garlic bread or food seasoned with garlic, call your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) the same day — particularly for cats, small dogs, supplements or repeated exposure. Note the form and rough amount, when it was eaten, and your pet's weight. Do not induce vomiting at home unless a veterinary professional instructs you. Vets may decontaminate a recent ingestion and will typically monitor bloodwork over several days for anaemia, supporting with fluids, oxygen or transfusion if needed. Do not give garlic supplements or 'natural' flea remedies containing garlic, check treat and leftover ingredients for garlic powder, and store bulbs and powders where pets cannot reach them.",
    alternatives: ["Carrot", "Green Beans", "Pumpkin"],
    related_food_slugs: ["onion", "leek-shallot", "chives"],
    faqs: [
      {
        question: "Can dogs eat garlic?",
        answer:
          "No. Garlic is toxic to dogs — several times more potent than onion by weight — because its organosulfur compounds damage red blood cells and can cause anaemia days later. There is no established safe dose, so never add it to food or give garlic supplements.",
      },
      {
        question: "Can cats eat garlic?",
        answer:
          "No — cats are more susceptible than dogs to Allium toxins because their haemoglobin oxidises more easily. Garlic in any form, including powder in sauces and leftovers, should be kept away from cats, and any exposure is worth a same-day vet call.",
      },
      {
        question: "Is garlic safe for dogs in small amounts for fleas?",
        answer:
          "No. The 'natural flea remedy' claim is unproven, and veterinary toxicology lists garlic as toxic to dogs and cats with no established safe level. Repeated small doses can accumulate red blood cell damage. Ask your vet about proven flea control instead.",
      },
      {
        question: "Is cooked garlic or garlic powder safe for pets?",
        answer:
          "No. Cooking does not destroy garlic's toxic compounds, and dried or powdered garlic is more concentrated than fresh cloves. Garlic bread, seasoned meat, sauces and stock can all carry a meaningful dose for a small dog or cat.",
      },
      {
        question: "My dog ate garlic — what should I do?",
        answer:
          "Call your vet or a poison helpline the same day, even if your dog seems fine — anaemia can develop over 1–5 days. Note the form, rough amount and your dog's weight, and do not induce vomiting at home unless a vet tells you to.",
      },
      {
        question: "Can puppies or kittens eat garlic?",
        answer:
          "Never. Young pets are small, so even a little garlic is a large dose per kilogram, and kittens share the cat's extra sensitivity to Allium toxins. Keep garlic, garlic bread and seasoned leftovers out of reach.",
      },
    ],
  },
  "xylitol-birch-sugar": {
    species_safety: {
      dog: "unsafe",
      cat: "unknown",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unsafe",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and ferrets — never feed xylitol (birch sugar). In dogs it can trigger a rapid insulin release that crashes blood sugar, and larger doses can cause liver failure. Cats do not appear to face the same risk, but sugar-free products have no place in a cat's diet.",
    benefits:
      "There is no benefit for any pet. Xylitol is a sugar alcohol used to sweeten human sugar-free gum, mints, candies, baked goods, some nut butters, toothpaste, mouthwash and chewable vitamins. It provides no essential nutrient a dog, cat or ferret needs; its only role in a pet's life is as a hidden poison to keep out of reach.",
    risks:
      "In dogs, xylitol is absorbed quickly and stimulates a rapid, dose-dependent insulin release from the pancreas — an effect that does not happen in people and, per the Merck Veterinary Manual, not in most other mammals. Doses above about 100 mg/kg have been associated with dangerously low blood sugar in dogs, and some dogs eating more than 500 mg/kg may develop severe liver injury or failure. Ferrets have also developed low blood sugar and seizures after eating xylitol, per the FDA. Merck states dogs are the only domestic species in which xylitol poisoning has been reported and cats are not at risk of the low blood sugar or liver injury; the FDA likewise says it does not seem as dangerous for cats. That is not a reason to offer it, as sugar-free products may contain other harmful ingredients. For rabbits, birds, hamsters, guinea pigs, horses, turtles and fish we found no reliable species-specific data, so they are rated unknown — keep it away from them too.",
    symptoms:
      "In dogs, signs of low blood sugar can develop within 30 minutes, or be delayed 12 to 18 hours if the xylitol is in a product such as some gums that slows absorption. Early signs include vomiting, decreased activity, weakness, staggering or incoordination and lethargy; severe cases progress to collapse, seizures and coma. Liver injury follows a slower clock: liver enzymes often rise within 4 to 12 hours, but visible signs such as lethargy, vomiting, yellowing of the eyes or gums (icterus) and abnormal bleeding from clotting problems may not appear until 24 to 48 hours or later. A dog that looks recovered after a few hours is therefore not automatically in the clear.",
    vet_advice:
      "Treat any known or suspected xylitol ingestion by a dog or ferret as an emergency: call your veterinarian, an emergency clinic or an animal poison control centre (ASPCA Animal Poison Control 888-426-4435; Pet Poison Helpline 855-764-7661) immediately, and take the packaging so the amount can be estimated. Do not wait for symptoms, because blood sugar can fall within the hour and liver damage can follow a day or two later. Never induce vomiting at home unless a veterinarian tells you to — vomiting should only be attempted under veterinary supervision in a pet that is still clinically normal, and activated charcoal does not appreciably bind xylitol. Store gum, mints, toothpaste and sugar-free nut butters where pets cannot counter-surf or raid bags, and use only pet toothpaste for pets.",
    alternatives: ["Carrot", "Apple", "Blueberries"],
    related_food_slugs: ["peanut-butter-xylitol-free", "chocolate", "grapes-raisins", "coffee-caffeine"],
    faqs: [
      {
        question: "Can dogs eat xylitol or birch sugar?",
        answer:
          "No, never. Even a small amount can be dangerous: doses above about 100 mg/kg have been linked to a rapid crash in blood sugar in dogs, and above about 500 mg/kg some dogs develop liver failure. There is no safe serving size.",
      },
      {
        question: "Can cats eat xylitol?",
        answer:
          "Cats do not appear to face the same risk: Merck states cats are not at risk of the low blood sugar or liver injury seen in dogs. Still, never offer sugar-free products to a cat, and call your vet if yours eats a large amount.",
      },
      {
        question: "Which products contain xylitol?",
        answer:
          "Sugar-free gum and mints are the classic source, but it also appears in sugar-free candies, baked goods, some peanut and nut butters, toothpaste, mouthwash, chewable vitamins, supplements and some liquid medicines. It may be labelled birch sugar or wood sugar, so always read the ingredient list.",
      },
      {
        question: "How much xylitol is toxic to a dog?",
        answer:
          "The Merck Veterinary Manual associates doses above roughly 100 mg per kg of body weight with low blood sugar, and doses above 500 mg/kg with possible severe liver failure in some dogs. For a 10 kg dog, 100 mg/kg is only about 1 gram of xylitol — treat any amount as an emergency.",
      },
      {
        question: "Can puppies eat xylitol?",
        answer:
          "No. Puppies are at least as vulnerable as adult dogs, and their small size means a single piece of gum can deliver a larger dose per kilogram. Keep sugar-free products in closed cupboards and check school bags and handbags, a common source of accidental exposure.",
      },
      {
        question: "What if my dog ate sugar-free gum?",
        answer:
          "Call your veterinarian, an emergency clinic or a poison control centre right away, even if your dog seems fine, and bring the packet. Do not induce vomiting unless a vet instructs you. Signs can start within 30 minutes but may be delayed 12 to 18 hours with gum, so monitoring matters.",
      },
    ],
  },
  "avocado": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "unknown",
      guinea_pig: "unsafe",
      ferret: "unknown",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unsafe",
    },
    short_answer:
      "Moderation for dogs and cats: plain avocado flesh is considered non-toxic to them, but it is fatty and best kept to a rare, tiny taste, if offered at all. It is unsafe for birds, rabbits, guinea pigs, horses and fish, because its persin toxin can damage the heart in those species.",
    benefits:
      "Avocado flesh is nutrient-dense for people, providing monounsaturated fats and fibre, but a dog or cat gains nothing essential from it that a complete pet food does not already supply. Its high fat content is a drawback rather than a benefit for pets: too much can cause stomach upset and, in some dogs, trigger pancreatitis, and regular feeding adds calories that promote weight gain. Think of it as an unnecessary extra, not a health treat, and skip it entirely for overweight pets or those prone to pancreatitis.",
    risks:
      "The toxin in avocado is persin, found throughout the plant and concentrated in the leaves, skin and bark; the flesh contains less. Pet Poison Helpline considers avocado non-toxic to dogs and cats, and the ASPCA calls it primarily a problem for birds, rabbits, donkeys, horses and ruminants, with cardiovascular damage and death the biggest concern in birds and rabbits. Veterinary references also list guinea pigs and fish among susceptible species. For dogs and cats the practical dangers are different: the large, hard pit can choke a pet or lodge in the stomach or intestines and require emergency surgery, and the fatty flesh can upset digestion. Guacamole adds a further hazard, as it often contains onion and garlic, both poisonous to dogs and cats. We found no reliable data for hamsters, ferrets or turtles, so they are rated unknown and should not be fed avocado.",
    symptoms:
      "In dogs and cats, a small taste of flesh usually causes no signs; larger amounts may bring vomiting, diarrhoea and loss of appetite, and pancreatitis from the fat can cause repeated vomiting, diarrhoea and lethargy. A swallowed pit may cause repeated vomiting, straining, abdominal discomfort, lethargy and loss of appetite as it obstructs the gut. In susceptible species such as birds and rabbits, persin can damage heart muscle within about 24 to 48 hours, causing weakness, breathing difficulty and, in severe cases, death; horses may also develop swelling of the head and neck.",
    vet_advice:
      "If you choose to share avocado with a healthy adult dog, offer only plain ripe flesh with skin, pit and leaves removed, no salt or seasoning, mashed or in small pieces. The AKC suggests no more than about 1 teaspoon per 10 pounds (4.5 kg) of body weight, occasionally — roughly 1 teaspoon for a small dog and about 2.5 teaspoons for a 25-pound dog — and advises skipping it for puppies, overweight dogs and dogs prone to pancreatitis. Cats need even less and are better given none. Call a veterinarian immediately if your pet swallows a pit, eats skin or leaves, eats guacamole, or shows vomiting, diarrhoea or lethargy; a bird, rabbit, guinea pig, horse or fish that eats any part needs urgent veterinary advice.",
    alternatives: ["Green Beans", "Carrot", "Cucumber"],
    related_food_slugs: ["banana", "coconut", "pumpkin", "sweet-potato"],
    faqs: [
      {
        question: "Can dogs eat avocado?",
        answer:
          "A small amount of plain flesh is considered non-toxic to dogs, but it is high in fat and not a recommended treat. Never give the pit, skin or leaves, and skip avocado entirely for puppies, overweight dogs and dogs prone to pancreatitis.",
      },
      {
        question: "Can cats eat avocado?",
        answer:
          "Avocado flesh is considered non-toxic to cats as well as dogs, though the pit is a choking and obstruction risk. Cats gain no benefit from it, so it is best not to offer it; a lick of plain flesh is unlikely to be an emergency, but watch for vomiting or diarrhoea.",
      },
      {
        question: "How much avocado can a dog have?",
        answer:
          "The AKC suggests no more than about 1 teaspoon of plain mashed flesh per 10 pounds (4.5 kg) of body weight, and only occasionally. That is about 1 teaspoon for a small dog and roughly 2.5 teaspoons for a 25-pound dog. More than that risks stomach upset from the fat.",
      },
      {
        question: "Is avocado safe for birds and rabbits?",
        answer:
          "No. Persin in avocado is toxic to birds and rabbits, and heart damage and death are the main concern in these species, according to the ASPCA. Guinea pigs, horses and fish are also listed as susceptible, so keep avocado and avocado plants well away from them.",
      },
      {
        question: "Can puppies or kittens eat avocado?",
        answer:
          "It is best avoided. Young animals have sensitive stomachs, rich fatty food can upset digestion, and the pit is a serious choking and blockage hazard for a small pet. Stick to their regular complete food and vet-approved treats instead.",
      },
      {
        question: "What if my dog ate an avocado pit or guacamole?",
        answer:
          "Treat a swallowed pit as an emergency and contact a veterinary hospital immediately, even if your dog seems fine, because it can obstruct the intestines. Guacamole often contains onion and garlic, so call your vet or Pet Poison Helpline (855-764-7661) right away for advice.",
      },
    ],
  },
  "macadamia-nuts": {
    species_safety: {
      dog: "unsafe",
      cat: "unknown",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs — never feed macadamia nuts, even as a small taste. They can cause weakness, especially in the hind legs, wobbling, tremors, vomiting and fever within about 12 hours. Cats do not seem to be affected in the same way, but nuts are still not a suitable cat food.",
    benefits:
      "There is no benefit for a dog that could justify the risk. Macadamia nuts are energy-dense and very high in fat, which on its own can upset a dog's stomach and contribute to pancreatitis in susceptible dogs. Whatever nutrients they contain for people are irrelevant here, because the nut is toxic to dogs through a mechanism researchers have not yet identified. For other pets there is likewise no reason to offer them: they are fatty, salty when seasoned, and a choking hazard for small animals.",
    risks:
      "Macadamia nuts are uniquely dangerous to dogs: the AKC notes that the specific toxin and mechanism have not been identified, and veterinary references report that dogs are the only species in which signs have been reported. The AKC states a dog can show symptoms from eating as little as 1/10 of an ounce per roughly 2 pounds of body weight, so a few nuts can affect a small dog. Raw, roasted, salted and chocolate-covered nuts are all a concern, and chocolate coating adds methylxanthine poisoning on top. The AKC says the nuts do not seem to affect cats, but that is an absence of reported poisoning, not proof of safety, so cats are rated unknown here rather than safe. We found no reliable species-specific data for rabbits, birds, hamsters, guinea pigs, ferrets, horses, turtles or fish; all are rated unknown and should not be fed macadamia nuts.",
    symptoms:
      "Signs in dogs usually appear within 12 hours of eating the nuts. The most common sign is weakness, especially in the hind legs, which can progress to wobbly, uncoordinated walking (ataxia), stiffness or an inability to stand or walk. Other signs include lethargy or depression, vomiting, diarrhoea, tremors or shaking, abdominal pain and a raised body temperature (hyperthermia). Many cases are mild and resolve within 12 to 48 hours, but serious cases involve constant shaking, high fever and inability to walk, so signs should never simply be waited out at home.",
    vet_advice:
      "If you suspect your dog has eaten even one macadamia nut, call your veterinarian as soon as possible, or contact Pet Poison Helpline (855-764-7661) or ASPCA Animal Poison Control (888-426-4435). Tell them how many nuts, whether they were chocolate-covered or salted, your dog's weight and when it happened. Vomiting may be induced if caught early, but only after speaking with a veterinarian — never induce vomiting at home on your own. Your vet may advise close observation at home for a mild case or hospital care with fluids and medication for weakness, tremors or fever. Keep nut bowls, baked goods and trail mix out of reach, especially around holidays.",
    alternatives: ["Carrot", "Green Beans", "Apple"],
    related_food_slugs: ["walnuts-black", "almonds", "chocolate", "peanut-butter-xylitol-free"],
    faqs: [
      {
        question: "Can dogs eat macadamia nuts?",
        answer:
          "No. Macadamia nuts are toxic to dogs and are listed among the top human foods to avoid giving them. Even a small amount can cause weakness, wobbling, tremors, vomiting and fever, so never offer even a taste.",
      },
      {
        question: "Can cats eat macadamia nuts?",
        answer:
          "The AKC says macadamia nuts do not seem to affect cats, and dogs are the only species in which poisoning has been reported. That is not the same as safe, though: the nuts are very fatty and a choking risk, so keep them away from cats and call your vet if yours eats several.",
      },
      {
        question: "How many macadamia nuts are toxic to a dog?",
        answer:
          "Very few. The AKC states a dog can show symptoms from as little as 1/10 of an ounce per roughly 2 pounds of body weight, so a small dog can react to just a nut or two. Treat any ingestion as a reason to call your vet.",
      },
      {
        question: "Are raw or roasted macadamia nuts safer for dogs?",
        answer:
          "No. Raw, roasted, salted and chocolate-covered macadamia nuts are all a concern for dogs, because cooking does not remove the unidentified toxin. Chocolate-covered nuts are worse still, as chocolate adds its own poisoning risk.",
      },
      {
        question: "Can puppies eat macadamia nuts?",
        answer:
          "No, and puppies are at greater risk because of their small body weight: a single nut is a larger dose per kilogram for a puppy than for an adult dog. Store nuts and nut-containing baked goods in closed containers out of reach.",
      },
      {
        question: "What if my dog ate macadamia nuts?",
        answer:
          "Call your veterinarian or a poison control centre immediately, even if your dog seems fine, since signs can take up to about 12 hours to appear. Do not induce vomiting unless a vet tells you to. Watch for hind-leg weakness, wobbling, tremors, vomiting and fever.",
      },
    ],
  },
  "alcohol-beer": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — never give beer or any alcohol. Ethanol is absorbed quickly and can cause wobbling, vomiting, dangerously low blood sugar and body temperature, slowed breathing, coma and death. Beer adds a second danger for dogs: hops, which can trigger a life-threatening rise in body temperature.",
    benefits:
      "There is no benefit for any pet. Beer, wine, spirits and cocktails provide no nutrient a dog or cat needs, and even non-alcoholic beer is not a safe substitute because it still contains hops and may contain a small amount of alcohol. Alcohol also hides in liquor-filled chocolates, rum cakes and other desserts, and in raw yeast bread dough, which ferments in the stomach and produces ethanol. The only safe amount of alcohol for a pet is none.",
    risks:
      "Ethanol depresses the central nervous system, and pets are far smaller than people, so a drink that seems trivial can deliver a large dose per kilogram. Pet Poison Helpline notes that poisoning occurs when pets lick mixed drinks, beer or wine, eat liquor-centred candies or consume raw bread dough made with yeast. The ASPCA warns alcohol can cause vomiting, diarrhoea, loss of coordination, central nervous system depression, breathing problems, tremors, abnormal blood acidity, coma and death, and that it can also drop blood sugar and body temperature. Beer carries an extra risk for dogs: hops used in brewing, especially spent hops from homebrewing, can cause malignant hyperthermia — a rapid, uncontrolled fever — with certain breeds reported at higher risk. Cats, puppies, kittens and small dogs reach a dangerous dose with very little. We found no reliable species-specific data for rabbits, birds, hamsters, guinea pigs, ferrets, horses, turtles or fish, so they are rated unknown; alcohol should be kept away from all pets.",
    symptoms:
      "Signs generally begin within about 30 to 60 minutes of drinking, because alcohol is absorbed quickly. Early signs include vomiting or drooling, diarrhoea, wobbling or difficulty walking (ataxia), disorientation, lethargy and tremors — a pet that looks drunk. As poisoning deepens, body temperature and blood sugar can fall dangerously, breathing can slow, and severe cases progress to seizures, coma, respiratory failure and death. After eating hops, a dog may instead develop heavy panting, a racing heart, vomiting, seizures and a rapidly rising fever, which is also an emergency.",
    vet_advice:
      "Call your veterinarian, an emergency clinic or a poison control centre (ASPCA Animal Poison Control 888-426-4435; Pet Poison Helpline 855-764-7661) immediately if your pet drinks any alcohol or eats hops or raw dough — do not wait for signs, and go straight to an emergency vet if your pet is wobbly, very sleepy, cold, vomiting repeatedly, breathing slowly or hard to wake. Note what was consumed, roughly how much is missing, and your pet's weight. Never induce vomiting at home unless a veterinarian instructs you: a sedated pet can inhale vomit into the lungs. Keep drinks, punch bowls and homebrewing hops out of reach, especially at parties and holidays.",
    alternatives: ["Cucumber", "Carrot", "Apple"],
    related_food_slugs: ["coffee-caffeine", "chocolate", "grapes-raisins", "xylitol-birch-sugar"],
    faqs: [
      {
        question: "Can dogs drink beer?",
        answer:
          "No. Beer is toxic to dogs because of its ethanol, and hops in beer add a second danger, including a potentially fatal rise in body temperature. Never let a dog lick beer foam, spilled cans or spent homebrewing hops.",
      },
      {
        question: "Can cats drink alcohol?",
        answer:
          "No. Alcohol is toxic to cats, and because cats are small, even a small amount can cause wobbling, vomiting, low blood sugar and body temperature, slowed breathing and coma. Treat any amount a cat swallows as a reason to call your vet immediately.",
      },
      {
        question: "How much alcohol is dangerous for a pet?",
        answer:
          "There is no established safe amount, and even small amounts can be life-threatening, especially for small dogs, cats, puppies and kittens. Spirits are more concentrated than beer or wine, so far less is needed to poison a pet. Call a poison control centre for any exposure.",
      },
      {
        question: "Is non-alcoholic beer safe for dogs?",
        answer:
          "No. Non-alcoholic beer still contains hops, which are toxic to dogs, and it may contain a small amount of alcohol. It offers a dog nothing beneficial, so do not offer it as a substitute.",
      },
      {
        question: "Can puppies or kittens have alcohol?",
        answer:
          "Absolutely not. Young animals are small, so a lick or two of a drink is a larger dose per kilogram, and they are more vulnerable to low blood sugar and body temperature. Keep all drinks and alcohol-containing desserts well out of reach.",
      },
      {
        question: "What if my pet drank beer or wine?",
        answer:
          "Call your veterinarian or a poison control centre right away, even if your pet seems fine, and note what and how much was consumed. Do not induce vomiting unless a vet tells you to. Wobbling, heavy sleepiness, cold body, slow breathing or collapse means an emergency vet now.",
      },
    ],
  },
  "coffee-caffeine": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — never give coffee or other caffeine. Caffeine over-stimulates the heart and nervous system and can cause restlessness, vomiting, a racing or irregular heartbeat, tremors, seizures and collapse. Dry grounds, beans, tea bags and caffeine pills are far more dangerous than a lick from a cup.",
    benefits:
      "There is no benefit for any pet. Caffeine is a stimulant drug, not a nutrient, and dogs and cats are more sensitive to its effects than people. Coffee, tea, energy drinks, soda, pre-workout and weight-loss supplements, and caffeine tablets or pouches all belong on the keep-away list. A pet that seems to enjoy the taste of a sweetened coffee drink is being drawn by the milk and sugar, not by anything it needs, and those drinks may also contain extra espresso shots.",
    risks:
      "Caffeine is a methylxanthine, the same stimulant family as theobromine in chocolate, and it speeds up the heart and nervous system. Pet Poison Helpline states that one or two licks of coffee, tea or soda is unlikely to cause poisoning in most pets, but that unused coffee grounds or beans, tea bags or supplements could cause serious toxicity in dogs or cats, and that moderate amounts of grounds or one or two diet pills can easily cause death in small dogs or cats. ASPCA Animal Poison Control data put mild methylxanthine signs at about 20 mg/kg of body weight, severe signs at 40 to 50 mg/kg and seizures at 60 mg/kg, with severe effects possible below published lethal doses. Small pets reach those doses quickly, so grounds in the bin, coffee pods and pills are the real household hazards. We found no reliable species-specific data for rabbits, birds, hamsters, guinea pigs, ferrets, horses, turtles or fish, so they are rated unknown and caffeine should be kept away from them too.",
    symptoms:
      "Signs typically begin within 1 to 2 hours of exposure. Early signs include hyperactivity, restlessness and an inability to settle, panting, vomiting or diarrhoea, and drinking and urinating more than usual. As the dose rises, heart rate and blood pressure climb and the heartbeat can become abnormal, with tremors, stiffness or wobbly movement and a raised body temperature. Severe poisoning can progress to seizures and collapse, and can be fatal without treatment. Because pets clear caffeine slowly, signs can last many hours.",
    vet_advice:
      "Call your veterinarian, an emergency clinic or a poison control centre (ASPCA Animal Poison Control 888-426-4435; Pet Poison Helpline 855-764-7661) immediately if your pet eats coffee grounds, beans, a tea bag, a caffeine pill or supplement, or drinks a significant amount of coffee or an energy drink — bring the packaging so the caffeine content can be estimated. Go straight to an emergency vet if your pet is restless, panting hard, trembling, vomiting, has a racing heartbeat, or has seized or collapsed. Never induce vomiting at home unless a veterinarian tells you to. Store grounds, pods and pills in closed containers, and empty bin contents where a dog cannot raid them.",
    alternatives: ["Cucumber", "Carrot", "Celery"],
    related_food_slugs: ["chocolate", "alcohol-beer", "xylitol-birch-sugar", "grapes-raisins"],
    faqs: [
      {
        question: "Can dogs drink coffee?",
        answer:
          "No. Coffee is toxic to dogs because of its caffeine, which over-stimulates the heart and nervous system. One or two licks is unlikely to poison most pets, according to Pet Poison Helpline, but never offer coffee deliberately and call your vet about any larger amount.",
      },
      {
        question: "Can cats have caffeine?",
        answer:
          "No. Cats are also more sensitive to caffeine than people, and their small size means a modest amount is a large dose. Grounds, beans, tea bags and caffeine pills could cause serious toxicity in a cat, so keep them out of reach.",
      },
      {
        question: "How much caffeine is toxic to a dog?",
        answer:
          "ASPCA Animal Poison Control data put mild methylxanthine signs at about 20 mg per kg of body weight, severe signs at 40 to 50 mg/kg and seizures at 60 mg/kg. For a 10 kg dog, mild signs could begin around 200 mg of caffeine — roughly the amount in a strong coffee or a caffeine pill.",
      },
      {
        question: "Are coffee grounds and beans worse than brewed coffee?",
        answer:
          "Yes. Dry grounds and beans are concentrated, so a mouthful delivers far more caffeine than a lick from a cup. Pet Poison Helpline warns that unused grounds or beans could cause serious toxicity, so secure bins, compost caddies and bags of beans.",
      },
      {
        question: "Can puppies or kittens have coffee?",
        answer:
          "No. Their small body weight means even a small amount of caffeine is a larger dose per kilogram, and young animals are more vulnerable to heart and nervous system effects. Keep cups, grounds and pills away from them at all times.",
      },
      {
        question: "What if my pet ate coffee grounds or a caffeine pill?",
        answer:
          "Call your veterinarian or a poison control centre immediately, even if your pet seems fine, and bring the packaging. Do not induce vomiting unless a vet instructs you. Restlessness, hard panting, trembling, vomiting, a racing heartbeat or seizures mean an emergency vet now.",
      },
    ],
  },
  "cooked-bones": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — never offer cooked bones of any kind. Cooking makes bone brittle, so it can splinter into sharp pieces that choke, cut or block the digestive tract. There is no safe size or safe cooked bone.",
    benefits:
      "Cooked bones offer no benefit worth the risk. Bone does contain calcium and phosphorus, but a pet on a complete diet does not need table bones for minerals, and the meat or marrow clinging to a cooked bone can be given safely without the bone itself. Use a vet-approved chew instead.",
    risks:
      "The hazard is mechanical, not poisonous. Heat dries bone out and makes it brittle, so chewing breaks it into sharp shards instead of crumbling it. Chicken, turkey and other hollow poultry bones splinter especially easily, but rib, ham, steak and pork bones are also dangerous, and smoked or baked 'bone treats' sold in shops carry the same warning. Shards can crack teeth, cut the mouth and tongue, lodge in the throat or windpipe, or stick in the oesophagus, stomach or intestines. A fragment that pokes through the gut wall can leak contents into the abdomen and cause peritonitis, a life-threatening infection. Cats face the same splintering risk as dogs, and small pets are at greater risk of blockage from a given fragment because their digestive tract is narrower. The FDA received about 68 reports of illness linked to processed bone treats between 2010 and 2017, involving about 90 dogs, with about 15 deaths reported.",
    symptoms:
      "Some signs appear at once: gagging, retching, coughing, repeated swallowing, drooling, pawing at the mouth, or difficulty breathing if a piece is stuck in the throat or windpipe. Mouth cuts, a broken tooth, reluctance to eat and vomiting may follow within hours. Signs of a blockage or gut injury can take hours to days to develop and include repeated vomiting, loss of appetite, a tight or painful belly, straining to pass stool, constipation, diarrhoea, blood in vomit or stool, black tarry stool, lethargy and collapse. A pet that seems fine at first can still be in trouble, so absence of immediate signs does not rule out injury.",
    vet_advice:
      "If your dog or cat has eaten a cooked bone, call your vet or an emergency clinic for advice straight away, especially if a large piece or many fragments were swallowed. Go in immediately if there is choking, gagging, heavy drooling, repeated retching, trouble breathing, vomiting with blood, a swollen or painful belly, straining without stool, or collapse. Do not induce vomiting unless a vet tells you to, because sharp fragments can injure the oesophagus on the way back up. Do not reach into the throat or try to pull out a bone you cannot clearly and easily see — you may push it deeper or get bitten; leave removal to the vet. Note what type of bone it was, roughly how much was eaten and when, and watch appetite, vomiting and stools closely over the following days, reporting any change.",
    alternatives: ["Carrot", "Cooked Chicken", "Pumpkin"],
    related_food_slugs: ["cooked-chicken", "cooked-beef", "bacon-sausage", "carrot"],
    faqs: [
      {
        question: "Can dogs eat cooked bones?",
        answer:
          "No. Cooked bones of every kind — chicken, turkey, rib, ham or steak — can splinter into sharp pieces that choke a dog or cut and block the gut. The FDA warns that bones and processed bone treats can lead to emergency surgery or even death, so keep table bones out of reach.",
      },
      {
        question: "Can cats eat cooked bones?",
        answer:
          "No. Cooking makes bone brittle for cats too, and splinters can lodge in a cat's mouth or throat or pierce the stomach and intestines. Fish bones are also sharp and easily swallowed, so never offer cooked bones to a cat as a treat.",
      },
      {
        question: "How much cooked bone is safe for a dog?",
        answer:
          "There is no safe amount. Risk depends on the size and shape of the fragments rather than a dose, and even one splinter can lodge or perforate. If your dog has swallowed any cooked bone, call your vet for advice instead of waiting for signs.",
      },
      {
        question: "Are raw bones safer than cooked bones?",
        answer:
          "Raw bones splinter less readily, but they are not risk-free: they can still crack teeth, choke, block the gut and carry bacteria such as Salmonella. Many vets advise skipping bones altogether and using a vet-approved chew instead. Never substitute a cooked bone thinking size makes it safe.",
      },
      {
        question: "Can puppies or kittens have cooked bones?",
        answer:
          "No — puppies and kittens should never have cooked bones. Their smaller airways and digestive tracts block more easily, and young animals chew and gulp unpredictably. Offer age-appropriate chews and toys instead, and keep cooked carcasses and bin scraps away from them.",
      },
      {
        question: "What if my pet ate a cooked bone?",
        answer:
          "Call your vet or an emergency clinic now and say what bone, how much and when. Do not make your pet vomit unless the vet instructs it, and do not pull at anything stuck in the throat. Watch for gagging, drooling, vomiting, straining, blood in stool or a painful belly over the next few days.",
      },
    ],
  },
  "raw-yeast-dough": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — raw yeast dough is an emergency food, never a treat. In the warm stomach the dough keeps rising while the yeast produces alcohol, so a pet can develop dangerous stomach distension and alcohol poisoning at the same time.",
    benefits:
      "Raw yeast dough has no benefit for pets. It is essentially flour, water, salt and live baker's yeast, with none of the nutrition a dog or cat needs, and any calories it provides come packaged with two serious hazards. Even fully baked plain bread is only an occasional, nutritionally empty extra; the unbaked dough, with active yeast still fermenting, should never be fed deliberately or left where a pet can steal it while it proves.",
    risks:
      "The danger is a double one. Baker's yeast — including cake, active dry, instant and quick-rise yeast, and sourdough starter — ferments sugars in the dough into carbon dioxide gas and ethanol. Inside the warm, moist stomach the dough continues to expand, stretching and distending the stomach; in extreme cases this can obstruct the stomach, compress the diaphragm so breathing is harder, or contribute to gastric dilatation and volvulus (GDV, a twisted stomach), particularly in large, deep-chested dogs. At the same time the ethanol produced is rapidly absorbed into the bloodstream, causing alcohol toxicosis with falling blood sugar, blood pressure and body temperature. Pet Poison Helpline classifies bread dough as moderate to severe toxicity depending on the amount eaten, with no known safe or toxic dose. Doughs containing garlic, onion, raisins or chocolate add further poisons. Cats are affected as well as dogs, and a small pet reaches a dangerous stomach volume and alcohol level from a smaller piece.",
    symptoms:
      "Signs typically appear within about an hour of eating raw dough, but they can be delayed by several hours while fermentation builds, so a pet that looks normal at first is not in the clear. Early signs include a swelling, tight or painful belly, restlessness, drooling, vomiting and retching that brings nothing up. As alcohol is absorbed the pet may act drunk: wobbling, disorientation, unusual vocalisation, weakness and sleepiness. Severe cases progress to low blood sugar, slow or laboured breathing, collapse, coma and death, especially after large amounts without treatment. Unproductive retching with a distended abdomen is an emergency sign of possible GDV.",
    vet_advice:
      "Treat any raw yeast dough ingestion as urgent: call your vet, an emergency clinic or a pet poison helpline immediately, even if your pet shows no signs, and say how much dough, what kind and when it was eaten. Do not wait to see whether signs develop, because expansion and alcohol production continue in the stomach. Do not induce vomiting unless a vet or poison service specifically tells you to — a pet that is already wobbly, sleepy or retching unproductively can choke or inhale vomit, and retching with nothing coming up needs immediate veterinary assessment. Do not give activated charcoal, milk, oil or home remedies. Keep proving dough in a closed oven, microwave or cupboard, remembering cats can reach counters, and secure bins containing discarded dough.",
    alternatives: ["Carrot", "Apple", "Pumpkin"],
    related_food_slugs: ["bread-plain-white", "cinnamon", "apple", "pumpkin"],
    faqs: [
      {
        question: "Can dogs eat raw yeast dough?",
        answer:
          "No. Raw dough keeps rising in a dog's stomach while the yeast produces alcohol, causing stomach distension and alcohol poisoning together. Pet Poison Helpline rates it moderate to severe toxicity with no known safe dose, so treat any ingestion as urgent.",
      },
      {
        question: "Can cats eat raw yeast dough?",
        answer:
          "No. Bread dough poisoning affects cats as well as dogs, with the same expansion and ethanol risks, and a cat needs a smaller amount to be in trouble. Keep proving dough in a closed oven or cupboard, since cats climb onto counters.",
      },
      {
        question: "How much raw dough is dangerous?",
        answer:
          "There is no established safe amount, and severity depends on the quantity eaten relative to the pet's size. Even a modest piece can keep fermenting, so call your vet or a poison helpline about any amount rather than judging by size alone.",
      },
      {
        question: "Is baked bread safer than raw dough?",
        answer:
          "Yes — baking kills the yeast and stops fermentation, so plain baked bread does not carry the rising-dough or alcohol risk. It is still a nutritionally empty extra and flavoured breads may contain garlic, onion or raisins, which are toxic, so only plain bread in small amounts.",
      },
      {
        question: "Can puppies or kittens have raw dough?",
        answer:
          "Never. Puppies and kittens are small, so a piece of dough fills more of the stomach and produces a higher alcohol level for their body weight. Keep dough, starters and bin scraps completely out of reach of young pets.",
      },
      {
        question: "What if my pet ate raw yeast dough?",
        answer:
          "Call your vet, an emergency clinic or a pet poison helpline immediately, even with no signs yet, because signs can be delayed several hours. Do not induce vomiting unless told to, and go in at once for a swollen belly, unproductive retching, wobbling or collapse.",
      },
    ],
  },
  "nutmeg": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unknown",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — do not feed nutmeg or nutmeg-spiced food on purpose. Nutmeg contains myristicin, which in large amounts can cause disorientation, a racing heart, hallucinations and seizures. A trace in a bite of baked food is very unlikely to cause serious poisoning, but the spice jar is a real hazard.",
    benefits:
      "Nutmeg offers pets no benefit. It is the hard seed of the tropical evergreen Myristica fragrans, used in tiny amounts to flavour human food, and it provides no nutrient a dog or cat needs. The same applies to mace, which comes from another part of the same seed. Flavouring a pet's food with nutmeg adds only risk, so there is no reason to include it in home-cooked pet meals or treats, however small the pinch.",
    risks:
      "The toxic compound is myristicin. Pet Poison Helpline notes that the small amount of nutmeg used in recipes is very unlikely to cause serious toxicity, though mild stomach upset can occur, whereas a very large amount can produce myristicin poisoning. The AKC likewise says a bite of cookie may have little or no effect but advises keeping dogs away from nutmeg altogether. The realistic danger is a pet getting into ground nutmeg, whole nutmegs, or a heavily spiced dish such as pumpkin pie or eggnog — and those foods may also contain other hazards such as alcohol, raisins, chocolate or xylitol. Because dose scales with body weight, a small dog or a cat reaches a harmful amount from less spice than a large dog. No reliable toxic dose in grams is established in the sources checked, so quantity should be judged by a vet or poison helpline, not by a home threshold. Nutmeg essential oil is a concentrated form and should also be kept away from pets.",
    symptoms:
      "After a small taste, mild stomach upset such as vomiting may be the only sign. Larger ingestions can cause disorientation, dry mouth, vomiting, tremors, lack of coordination, agitation, hallucinations, increased heart rate, high blood pressure and abdominal pain, and in severe cases seizures. Pet Poison Helpline warns that symptoms can last up to 48 hours, so a pet that seems to improve still needs monitoring. Seek help promptly for any confusion, unsteady walking, trembling or racing heart after nutmeg exposure, rather than waiting for the full picture to develop.",
    vet_advice:
      "If your dog or cat has eaten more than a trace of nutmeg — for example spilled ground spice, a whole nutmeg, or a serving of spiced pie — call your vet or a pet poison helpline straight away and report how much was eaten, in what form, and your pet's weight. Do not use home remedies and do not induce vomiting unless your vet or poison control specifically advises it. Veterinary treatment may involve monitoring heart rate and blood pressure, IV fluids and keeping the pet safe through hallucinations or seizures. Store nutmeg, mace and spice blends in closed cupboards, and do not share eggnog or heavily spiced holiday baking with pets.",
    alternatives: ["Cinnamon", "Pumpkin", "Apple"],
    related_food_slugs: ["cinnamon", "pumpkin", "apple", "banana"],
    faqs: [
      {
        question: "Can dogs eat nutmeg?",
        answer:
          "No. Nutmeg contains myristicin, which can cause disorientation, a fast heart rate, high blood pressure, hallucinations and seizures in dogs. A bite of cookie is unlikely to have much effect, but the AKC advises keeping dogs away from nutmeg altogether.",
      },
      {
        question: "Can cats eat nutmeg?",
        answer:
          "No. Cats are also at risk from myristicin, and their small size means less spice is needed to cause harm. Keep ground nutmeg, whole nutmegs, mace and spiced foods such as eggnog out of a cat's reach.",
      },
      {
        question: "How much nutmeg is toxic to a pet?",
        answer:
          "No exact toxic dose is established. Pet Poison Helpline says recipe amounts are very unlikely to cause serious toxicity, while a very large amount — such as getting into the spice jar — can poison a pet. Ask a vet or poison helpline about the specific amount eaten.",
      },
      {
        question: "Is cooked nutmeg in baked goods safer?",
        answer:
          "Cooking does not make nutmeg a safe pet food, but the amount in a bite of baked goods is very unlikely to cause serious poisoning, though mild stomach upset is possible. Do not deliberately share spiced pie, cookies or eggnog, which may contain other toxic ingredients too.",
      },
      {
        question: "Can puppies or kittens have nutmeg?",
        answer:
          "No. Puppies and kittens weigh little, so a smaller amount of myristicin affects them, and spiced foods often contain sugar, alcohol or other hazards. Keep spice jars and holiday baking away from young pets entirely.",
      },
      {
        question: "What if my pet ate nutmeg?",
        answer:
          "Call your vet or a pet poison helpline, especially after ground spice, a whole nutmeg or a serving of spiced food, and give the amount and your pet's weight. Do not induce vomiting unless told to. Watch for vomiting, disorientation, tremors or a racing heart; signs can last up to 48 hours.",
      },
    ],
  },
  "rhubarb": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Unsafe for dogs and cats — do not feed rhubarb, and keep pets away from the plant. The leaves and roots contain soluble calcium oxalates that can lower blood calcium and damage the kidneys. The stalk used in pies contains very little oxalate, but it is still not a pet food.",
    benefits:
      "Rhubarb has no useful benefit for pets. The stalk (petiole) is the part people cook into pies and jams, and Pet Poison Helpline notes it contains very little soluble oxalate and is virtually non-toxic — but it is intensely tart, offers a dog or cat nothing nutritionally important, and is usually served with large amounts of sugar. The leaves, by contrast, have no food value at all and are the dangerous part of the plant, along with the roots. There is no reason to offer any part of rhubarb to a pet.",
    risks:
      "The ASPCA lists rhubarb (pie plant) as toxic to dogs, cats and horses, with soluble calcium oxalates as the toxic principle and the leaves and roots as the most toxic parts. Unlike the insoluble oxalate crystals in some houseplants, soluble oxalates are absorbed from the gut into the bloodstream, where they bind calcium and can cause a sudden drop in blood calcium; calcium oxalate crystals can then form in the kidneys and injure them, with kidney failure reported in grazing animals. Pet Poison Helpline describes dangerous concentrations in the greens or leaves, while stalks contain very little. The practical risks are garden and compost access: fallen or trimmed leaves, crowns and roots within reach of a dog, cat, rabbit or horse. Small animals are at greater risk from a given mouthful because the dose per body weight is higher. No toxic dose by weight or number of leaves is established in the sources checked.",
    symptoms:
      "Early signs after eating rhubarb leaves include drooling or salivation, vomiting and other stomach upset, and loss of appetite. As soluble oxalates are absorbed, weakness, trembling or tremors can develop as blood calcium falls. Kidney injury may follow, with excessive urination containing calcium oxalate crystals, and in severe cases kidney failure. Because the kidney effects are not immediate, a pet that only drooled or vomited at first still needs veterinary advice after a significant leaf ingestion, and any trembling, weakness or change in urination should be treated as urgent.",
    vet_advice:
      "If your pet has eaten rhubarb leaves or roots, remove any remaining plant material and call your vet or a pet poison helpline promptly, even if signs are mild, reporting which part and roughly how much was eaten and your pet's weight. Do not induce vomiting unless a vet or poison service tells you to. Go in urgently for tremors, weakness, repeated vomiting or changes in urination. A nibble of plain stalk is far less concerning than leaf ingestion, but sugary pie or jam should still be reported if eaten in quantity, and your vet can advise. Fence garden rhubarb, dispose of trimmed leaves where pets and grazing animals cannot reach them, and never put rhubarb leaves in pet enclosures or runs.",
    alternatives: ["Celery", "Cucumber", "Apple"],
    related_food_slugs: ["celery", "cucumber", "spinach", "apple"],
    faqs: [
      {
        question: "Can dogs eat rhubarb?",
        answer:
          "No. The ASPCA lists rhubarb as toxic to dogs: the leaves and roots contain soluble calcium oxalates that can cause vomiting, drooling, low blood calcium, tremors and kidney injury. Keep dogs away from garden plants, trimmings and compost.",
      },
      {
        question: "Can cats eat rhubarb?",
        answer:
          "No. Rhubarb is toxic to cats for the same reason — soluble oxalates in the leaves and roots. A cat chewing a leaf needs prompt veterinary advice, especially if drooling, vomiting, weakness or trembling develops.",
      },
      {
        question: "How much rhubarb is dangerous?",
        answer:
          "No safe amount of leaf or root is established, and no toxic dose by weight is published in the sources checked. Treat any significant leaf ingestion as worth a call to your vet or a poison helpline, particularly for a small pet.",
      },
      {
        question: "Are rhubarb stalks safe, since people eat them?",
        answer:
          "Stalks contain very little soluble oxalate and Pet Poison Helpline calls them virtually non-toxic, unlike the leaves. Even so, stalk is tart, nutritionally pointless for pets and usually cooked with sugar, so do not offer it as a treat; the leaves remain dangerous.",
      },
      {
        question: "Can puppies or kittens have rhubarb?",
        answer:
          "No. Puppies and kittens are small, so a mouthful of leaf is a larger dose for their body weight, and young animals explore gardens and compost. Keep rhubarb plants, cut leaves and roots completely out of their reach.",
      },
      {
        question: "What if my pet ate rhubarb leaves?",
        answer:
          "Remove any remaining leaves and call your vet or a pet poison helpline now, saying which part and how much was eaten. Do not induce vomiting unless told to. Watch for drooling, vomiting, weakness, trembling or changed urination, and seek urgent care if they appear.",
      },
    ],
  },
  "cherry": {
    species_safety: {
      dog: "moderation",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unsafe",
      hamster: "unsafe",
      guinea_pig: "unsafe",
      ferret: "unknown",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Whole cherries are unsafe for dogs and cats; only the ripe flesh is free of cyanide compounds. The AKC says dogs can eat small amounts of plain pitted cherry flesh but does not recommend cherries, because pits, stems and leaves are toxic and pits can block the gut. Cats should not be fed cherries.",
    benefits:
      "The ripe flesh of a cherry is the only part with any food value: it provides water, fibre and natural sugars, with small amounts of vitamins. Safer fruits replace it easily; the AKC calls cherries far less safe than many other fruits. The pit, stem and leaves have no benefit and carry the hazards, and processed or maraschino cherries add sugar without adding anything useful, so they are not a treat option either.",
    risks:
      "Cherry pits (seeds), stems and leaves contain cyanogenic glycosides, compounds that can release cyanide. Pet Poison Helpline notes that all parts of the plant other than the ripe pulp are considered toxic, that cyanide may be released if a pit is chewed and crushed, and that a pit swallowed whole is not expected to cause poisoning — but it can still lodge in the digestive tract and cause a foreign-body blockage, especially in a small dog or cat. The ASPCA lists sweet cherry as toxic to dogs, cats and horses, with stems, leaves and seeds particularly toxic while wilting. Cyanide prevents cells from using oxygen, so a large enough exposure is fast-acting and dangerous; the AKC notes a single pit is unlikely to cause cyanide poisoning, while repeated exposure or larger quantities increase the risk. Birds and pocket pets that gnaw and crack seeds open can expose themselves to the cyanide inside, so pits must always be removed for them too.",
    symptoms:
      "A swallowed pit may cause no immediate signs, then blockage signs can appear within about 24 hours: vomiting, decreased appetite, constipation and reduced stool production, with belly pain and lethargy as a blockage worsens. Cyanide poisoning from chewed pits, stems or leaves in quantity looks very different: dilated pupils, bright or brick-red gums, panting or difficulty breathing, inadequate oxygen, shock and collapse, and it can progress rapidly. Stomach upset and diarrhoea may occur with either problem. Because the two problems need different responses, tell your vet whether pits were chewed or swallowed whole and how many cherries were eaten.",
    vet_advice:
      "If you choose to share cherry with a dog at all, offer only a small amount of plain ripe flesh with every pit and stem removed, as a rare treat rather than a regular food, and choose safer fruit such as blueberries instead whenever possible; do not give cherries to cats, puppies or kittens, and never give maraschino or syrup-packed cherries. If your pet ate whole cherries, remove any remaining fruit and call your vet or a pet poison helpline for advice, especially if several cherries or chewed pits were eaten or you are unsure of the amount. Do not induce vomiting unless your vet tells you to. Seek emergency care immediately for laboured breathing, bright red gums, dilated pupils or collapse, and prompt care for vomiting, appetite loss, constipation or reduced stool in the day after a pit was swallowed.",
    alternatives: ["Blueberries", "Strawberries", "Watermelon"],
    related_food_slugs: ["blueberries", "strawberries", "plum", "peach"],
    faqs: [
      {
        question: "Can dogs eat cherries?",
        answer:
          "Only the flesh, and even then the AKC does not recommend cherries. Dogs can eat small amounts of plain pitted cherry flesh, but pits, stems and leaves contain cyanide compounds and a swallowed pit can block the gut, so safer fruits are a better choice.",
      },
      {
        question: "Can cats eat cherries?",
        answer:
          "No — do not feed cherries to cats. The ASPCA lists cherry as toxic to cats, and Pet Poison Helpline says consuming cherries is not recommended: pits, stems and leaves contain cyanide compounds and a pit can block a cat's intestines.",
      },
      {
        question: "How many cherries are dangerous for a dog?",
        answer:
          "A single pit is unlikely to cause cyanide poisoning, according to the AKC, but even one pit can choke or block a small dog, and multiple cherries — especially with chewed pits — raise both risks. Call your vet if several were eaten or you are unsure.",
      },
      {
        question: "Are pitted or maraschino cherries safe?",
        answer:
          "Plain pitted flesh in small amounts is the only form the AKC allows for dogs, with extreme caution in preparation. Maraschino and other processed cherries are packed with added sugar and should be avoided, and canned cherries may still contain an occasional pit.",
      },
      {
        question: "Can puppies or kittens have cherries?",
        answer:
          "No. Puppies and kittens are small enough for a single pit to block the gut, and they chew and gulp unpredictably, which raises the chance of crushing a pit. Keep whole cherries and stems away from young pets and offer safer fruit instead.",
      },
      {
        question: "What if my pet ate a cherry pit?",
        answer:
          "Call your vet or a pet poison helpline and say how many cherries were eaten and whether pits were chewed or swallowed whole. Do not induce vomiting unless told to. Watch for vomiting, appetite loss or constipation within 24 hours, and get emergency help for breathing difficulty or bright red gums.",
      },
    ],
  },
};
