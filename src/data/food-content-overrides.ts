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

  "salt": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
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
      "Salt is essential for dogs and cats only in the tiny amounts already present in a complete diet; never add it to their food. Excess salt causes sodium ion poisoning (hypernatraemia), which can progress from vomiting and extreme thirst to tremors, seizures and death.",
    benefits:
      "Sodium, the active part of salt (sodium chloride), is a genuine nutrient: Pet Poison Helpline notes it helps keep body fluids in balance and supports normal muscle and nerve function. That need is already met by a complete, balanced pet food, so there is no benefit in sprinkling extra salt on meals or offering salty human snacks. The benefit is in the trace amount in the diet, not in salt as a treat or seasoning, and more is not better.",
    risks:
      "The danger is a sudden excess of sodium, especially without enough fresh water. Pet Poison Helpline lists the usual culprits: homemade salt-dough ornaments and salt play dough, snow or ground treated with salt de-icer (often licked off paws), drinking excessive ocean water, and very salty snacks such as pretzels. Table salt, rock salt, kosher salt and sea salt are all sodium chloride, so 'natural' salts carry the same risk. Pets with kidney disease may be affected more easily because the kidneys regulate electrolytes. Never use salt or salt water to make a pet vomit: that alone can cause salt poisoning.",
    symptoms:
      "Pet Poison Helpline says signs can appear within 30 minutes to 4 hours of eating too much salt. Early signs include vomiting, diarrhoea, loss of appetite, excessive thirst and excessive urination, and lethargy. As poisoning worsens, pets may become wobbly or uncoordinated, disoriented or weak, then develop muscle tremors and seizures. Severe cases can lead to coma and, rarely, death. A pet that keeps trying to drink fresh water after a salty meal or beach swim is showing an early warning sign worth taking seriously.",
    vet_advice:
      "Do not add salt to pet food and keep salt dough, play dough, de-icing salt and salty snacks out of reach; at the beach, bring fresh water and discourage drinking seawater, and wipe salty paws after winter walks. If your pet ate a large amount of salt, salt dough or de-icer, or drank a lot of seawater, contact your vet or a poison helpline straight away rather than waiting for signs: ASPCA Animal Poison Control 888-426-4435 or Pet Poison Helpline 855-764-7661. Do not induce vomiting, and never give salt to induce it, unless a vet specifically tells you to. Treatment usually means carefully managed IV fluids, because lowering blood sodium too quickly can itself cause brain swelling, which is why this is not a home remedy situation. Remember that salt hides in ordinary human food too: crisps, pretzels, cured meats, soy sauce and takeaway meals can carry far more sodium than a pet should have, so sharing table scraps is a quieter route to the same problem. Fresh water should always be available, particularly after exercise, in hot weather and on beach trips.",
    alternatives: ["Carrot", "Cucumber", "Green Beans"],
    related_food_slugs: ["peanuts-salted", "chips-potato", "blue-cheese"],
    faqs: [
      {
        question: "Can dogs eat salt?",
        answer:
          "Dogs need only the small amount of sodium already in complete dog food. Never add salt to their meals or share salty snacks, because excess salt can cause sodium ion poisoning with vomiting, tremors and seizures.",
      },
      {
        question: "Can cats eat salt?",
        answer:
          "Cats likewise get enough sodium from a complete diet and should never be given added salt or salty human food. Too much salt is toxic to cats as well as dogs, so keep salty items out of reach.",
      },
      {
        question: "How much salt is too much for a dog?",
        answer:
          "There is no safe amount to add deliberately, and risk depends on the amount eaten, the dog's size and access to water. If a dog ate more than a lick of salt, salt dough or de-icer, call your vet or a poison helpline for advice based on its weight.",
      },
      {
        question: "Is sea salt or rock salt safer than table salt?",
        answer:
          "No. Table, sea, kosher and rock salt are all sodium chloride, and Pet Poison Helpline lists them together. Rock salt used as de-icer is a particular hazard when pets lick it from paws or eat treated snow.",
      },
      {
        question: "Can puppies and kittens have salty food?",
        answer:
          "No. Puppies and kittens are small, so a given amount of salt is a bigger dose for their body weight, and their complete puppy or kitten food already contains the sodium they need. Keep salty snacks and salt dough away from them.",
      },
      {
        question: "My dog ate salt dough or drank seawater — what should I do?",
        answer:
          "Contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) immediately, even if your dog seems fine, and make sure fresh water is available. Do not induce vomiting unless a vet tells you to, and never use salt to do it.",
      },
    ],
  },

  "mushroom-wild": {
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
      "Never feed wild mushrooms to dogs or cats, and treat any wild mushroom a pet eats as a potential emergency. Most wild mushrooms cause only stomach upset, but a few, such as Amanita species, contain amatoxins that can destroy the liver days later, and owners cannot reliably identify them.",
    benefits:
      "There is no benefit to feeding wild mushrooms: they offer nothing a complete pet diet lacks, and any possible nutrients are far outweighed by the identification risk. This page is about wild mushrooms found in gardens, lawns and woods, not the plain cultivated mushrooms sold for human food; even so, there is no need to share mushrooms with pets, and a mushroom picked outdoors should never be offered on the assumption that it looks like a shop-bought one.",
    risks:
      "The core problem is identification: harmless and deadly species can look alike, and even experts need the whole specimen, including the base of the stalk. The most dangerous are amatoxin-containing species such as death cap and destroying angel (Amanita species) and some Galerina and Lepiota species; their toxins damage liver and sometimes kidney cells. Other wild mushrooms cause different syndromes, including severe gastrointestinal irritation, drooling and other muscarinic effects, or nervous-system signs such as tremors. Because the species is usually unknown when a pet eats one, veterinary sources advise treating every wild mushroom ingestion as an emergency until it is identified.",
    symptoms:
      "Timing depends on the toxin, which is what makes amatoxin poisoning so deceptive. With death cap-type mushrooms there may be no signs for 6 to 24 hours, then vomiting, diarrhoea and abdominal pain, sometimes followed by a day of apparent recovery while liver damage progresses; liver failure, jaundice, bleeding problems and collapse can follow around 36 to 72 hours after eating. Other mushrooms act faster, causing vomiting, diarrhoea, drooling, lethargy, wobbliness or tremors within hours. A pet that looks fine a few hours after eating a wild mushroom is not necessarily safe.",
    vet_advice:
      "Keep pets away from mushrooms growing in lawns, mulch and woods, and remove wild mushrooms from areas your pet uses. If your dog or cat eats or may have eaten a wild mushroom, call your vet, an emergency clinic, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) immediately — do not wait for symptoms, because early treatment gives the best chance. If you can do so safely, photograph the mushroom and keep a sample (including the stalk base) in a paper bag for identification, and note when it was eaten. Do not induce vomiting unless a vet tells you to. There is no home antidote; vets may use decontamination, fluids and liver monitoring depending on the species and timing. Mushrooms also appear after rain in compost, mulch and around tree stumps, exactly where curious dogs sniff and graze, so a quick garden check after wet weather is worthwhile. Never taste-test or rely on colour, smell or whether wildlife has eaten a mushroom to judge safety for a pet.",
    alternatives: ["Carrot", "Green Beans", "Pumpkin"],
    related_food_slugs: ["potato-raw-green", "tomato-green-plant", "onion"],
    faqs: [
      {
        question: "Can dogs eat wild mushrooms?",
        answer:
          "No. Never feed wild mushrooms to dogs, because owners cannot reliably tell harmless species from deadly Amanita species whose amatoxins cause delayed liver failure. Treat any wild mushroom a dog eats as an emergency.",
      },
      {
        question: "Can cats eat wild mushrooms?",
        answer:
          "No. Wild mushrooms are unsafe for cats for the same reason: the species, and therefore the toxin, is usually unknown. If a cat eats one, contact a vet or poison helpline straight away rather than waiting for signs.",
      },
      {
        question: "How many wild mushrooms are dangerous?",
        answer:
          "Even a small amount of an amatoxin-containing mushroom can be dangerous, while a larger amount of a harmless species may only upset the stomach. Because you cannot know which you are dealing with, any amount eaten warrants an immediate call.",
      },
      {
        question: "Are shop-bought mushrooms the same as wild mushrooms?",
        answer:
          "No: this page concerns wild mushrooms, whose species is uncertain. Plain cultivated mushrooms are a different, identified food, but pets do not need them, and a mushroom picked outdoors should never be assumed to be the same as a shop-bought one.",
      },
      {
        question: "Can puppies or kittens eat wild mushrooms?",
        answer:
          "Absolutely not. Puppies and kittens explore with their mouths and their small size makes any toxin a larger dose. Keep them away from lawn and woodland mushrooms and call a vet immediately if one is eaten.",
      },
      {
        question: "My dog ate a mushroom in the garden and seems fine — what should I do?",
        answer:
          "Call your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) now anyway: the deadliest mushrooms often cause no signs for 6 to 24 hours. Photograph and keep a sample for identification, and do not induce vomiting unless told to.",
      },
    ],
  },

  "tomato-green-plant": {
    species_safety: {
      dog: "unsafe",
      cat: "unsafe",
      rabbit: "unknown",
      bird: "unknown",
      hamster: "unknown",
      guinea_pig: "unknown",
      ferret: "unknown",
      horse: "unsafe",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Green, unripe tomatoes and all green parts of the tomato plant — leaves, stems and vines — are toxic to dogs, cats and horses and should never be fed. Only fully ripe red tomato flesh is considered non-toxic, and then only plain and in small amounts.",
    benefits:
      "There is no benefit in the green parts of the plant; they are the toxic part and should be kept away from pets entirely. The nutritional value people associate with tomatoes belongs to the ripe red fruit, which the AKC notes provides fibre, potassium, vitamin C, vitamin K and folate, and which the ASPCA describes as a safe, non-toxic treat in moderation once ripe. Cats do not need tomato in any form, even though ripe fruit is not the hazard that the plant is.",
    risks:
      "Tomatoes are nightshades, and the green parts contain the glycoalkaloid toxins tomatine and solanine. The ASPCA lists the tomato plant as toxic to dogs, cats and horses, naming solanine as a toxic principle, while noting that ripe fruit is non-toxic; the AKC likewise says dogs should never ingest leaves or stems and should avoid young, green tomatoes. As the fruit ripens and turns fully red, tomatine levels fall dramatically, which is why ripeness is the dividing line. Tomato-based foods are a separate problem: sauces and ketchup often contain onion, garlic, salt or sugar, so they should not be shared even though ripe tomato itself is non-toxic.",
    symptoms:
      "The AKC lists signs of tomatine poisoning in dogs as loss of coordination, loss of appetite, muscle weakness, drooling, dilated pupils, tremors or seizures, lethargy, abdominal pain, irregular heartbeat, and vomiting or diarrhoea; ASPCA plant listings describe similar signs including severe gastrointestinal upset, depression, weakness and a slow heart rate. Poisoning is rare and usually requires a large amount, and most dogs recover fully, but small breeds and puppies can be affected by a smaller amount because of their size. Any of these signs after chewing plant material warrants prompt veterinary advice.",
    vet_advice:
      "Fence or supervise access to tomato plants, clear fallen green fruit, and never let pets chew leaves, stems or vines. If you share ripe tomato with a dog, remove every green part, dice the flesh, serve it plain in a small amount as an occasional treat, and cut cherry tomatoes small to reduce choking risk. If your pet ate green tomato or plant material in quantity, or shows drooling, vomiting, weakness, tremors or an irregular heartbeat, contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661). Do not induce vomiting unless a vet tells you to. Gardeners should also clear pruned tomato foliage and fallen unripe fruit from paths and compost areas pets can reach, rather than leaving trimmings where a dog can chew them. A partly green tomato is still an unripe tomato: wait for full, even ripeness before considering even a small piece of flesh.",
    alternatives: ["Carrot", "Cucumber", "Bell Pepper"],
    related_food_slugs: ["potato-raw-green", "mushroom-wild", "tomato-sauce", "onion"],
    faqs: [
      {
        question: "Can dogs eat green tomatoes?",
        answer:
          "No. Green, unripe tomatoes contain tomatine and solanine, and the AKC says dogs should avoid young, green tomatoes and never eat the leaves or stems. Only fully ripe red tomato flesh, plain and in small amounts, is considered non-toxic.",
      },
      {
        question: "Can cats eat tomato plants?",
        answer:
          "No. The ASPCA lists the tomato plant as toxic to cats as well as dogs and horses. Keep cats away from leaves, stems, vines and green fruit; ripe fruit is non-toxic but is not something cats need.",
      },
      {
        question: "How much green tomato is dangerous?",
        answer:
          "Poisoning usually takes a large amount and is rare, but small dogs and puppies can be affected by less. There is no safe serving of green tomato or plant, so call a vet if a pet ate a noticeable amount or shows any signs.",
      },
      {
        question: "Are ripe red tomatoes safe, raw or cooked?",
        answer:
          "Fully ripe red tomato flesh is considered non-toxic for dogs in small, plain amounts, raw or cooked, with all green parts removed. Tomato sauce and ketchup are different: they often contain onion, garlic, salt or sugar and should not be shared.",
      },
      {
        question: "Can puppies or kittens eat tomatoes?",
        answer:
          "Never give puppies or kittens green tomato or any plant material; their small size means a smaller amount can poison them. A tiny piece of ripe red flesh is not toxic for a puppy, but it is unnecessary, and kittens do not need tomato at all.",
      },
      {
        question: "My dog chewed tomato leaves — what should I do?",
        answer:
          "Note roughly how much was eaten and watch for drooling, vomiting, diarrhoea, weakness, tremors or loss of coordination. Contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) for advice, and do not induce vomiting unless told to.",
      },
    ],
  },

  "potato-raw-green": {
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
      "Raw, green or sprouted potato is unsafe for dogs and cats and should never be fed: green skin, sprouts and the plant carry the toxin solanine. Plain, fully cooked, non-green potato flesh is a different food and is safe for dogs in small amounts.",
    benefits:
      "There is no benefit in raw or green potato, and it should be thrown away rather than fed to any pet. The nutrients associated with potato belong to the cooked flesh: the AKC notes cooked white potato provides vitamin C, vitamin B6, iron, magnesium, fibre and some protein, and that plain mashed or soft cooked potato is fine for dogs in small amounts without butter or spices. Even then it is a starchy treat, not a meal replacement, and a complete diet already supplies what a dog needs.",
    risks:
      "Potatoes are nightshades, and raw potato contains solanine, a naturally occurring toxin. The AKC warns that when potatoes are exposed to light they can develop green spots indicating increased solanine, that green skins should be avoided altogether, and that raw or green potatoes are unsafe and potentially toxic; cooking lessens the compound, which is why only cooked potato is recommended. Sprouts, eyes, green skin and the leafy plant are the parts of greatest concern. Finished potato dishes add separate hazards: butter can trigger pancreatitis in dogs, and mashed potato or fries often contain salt, garlic or onion, which are themselves harmful.",
    symptoms:
      "The AKC advises seeking a veterinarian immediately if a pet that ate green potato is vomiting, has diarrhoea, shows lethargy or muscle weakness. Solanine-type poisoning from nightshade plants can also involve drooling, loss of appetite, severe gastrointestinal upset, drowsiness, confusion, dilated pupils and a slow heart rate. How unwell a pet becomes depends on its size, how much was eaten and how green or sprouted the potato was, so a large amount eaten by a small dog deserves a call even before signs appear.",
    vet_advice:
      "Store potatoes away from pets, discard green, sprouted or soft ones, and never toss raw peelings or chunks to a dog while cooking. If you share potato with a dog, choose a firm, non-green potato, cook it plain until soft enough to mash, serve a small amount with no butter, salt, oil or seasoning, and keep treats occasional. If your pet ate raw, green or sprouted potato or chewed the plant, contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661), especially if there is vomiting, diarrhoea, lethargy or weakness. Do not induce vomiting unless a vet tells you to. The same caution applies in the garden, where dug-up potatoes, peelings in compost and the leafy tops of potato plants should be kept away from pets. A potato that has greened in storage should be discarded whole rather than trimmed and shared, because the green colour signals increased solanine in and under the skin, and no amount of trimming makes a green potato a safe treat for a dog or cat.",
    alternatives: ["Sweet Potato", "Pumpkin", "Carrot"],
    related_food_slugs: ["tomato-green-plant", "mushroom-wild", "sweet-potato", "chips-potato"],
    faqs: [
      {
        question: "Can dogs eat raw potato?",
        answer:
          "No. The AKC states that raw or green potatoes are unsafe and potentially toxic for dogs because of solanine. Only plain, fully cooked, non-green potato in small amounts is considered safe.",
      },
      {
        question: "Can cats eat raw or green potato?",
        answer:
          "No, keep raw, green and sprouted potato away from cats too; green potato toxins are dangerous for pets generally. Cats do not need potato in any form, cooked or otherwise.",
      },
      {
        question: "How much raw or green potato is dangerous?",
        answer:
          "Risk depends on the pet's size, the amount eaten and how green or sprouted the potato was, so there is no safe serving to aim for. Call a vet if a pet ate a noticeable amount, or shows vomiting, diarrhoea, lethargy or weakness.",
      },
      {
        question: "Is cooked potato safe for dogs?",
        answer:
          "Yes, in moderation: plain boiled or baked potato, cooked until soft, with no butter, salt or seasoning, is fine in small amounts. Avoid fries, chips and mashed potato made with butter, milk, garlic or onion.",
      },
      {
        question: "Can puppies or kittens eat potato?",
        answer:
          "Never give puppies or kittens raw, green or sprouted potato; their small size makes any solanine a bigger dose. A puppy may have a tiny amount of plain cooked potato, but it is not needed, and kittens do not need potato.",
      },
      {
        question: "My dog ate green potato peelings — what should I do?",
        answer:
          "Contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) for advice based on how much was eaten and your dog's size, and watch for vomiting, diarrhoea, lethargy or muscle weakness. Do not induce vomiting unless told to.",
      },
    ],
  },

  "blue-cheese": {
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
      "Do not feed blue cheese to dogs or cats. Blue-veined cheeses such as Roquefort, Stilton and Gorgonzola are ripened with Penicillium mould that can produce roquefortine C, a tremorgenic mycotoxin, and they are also very high in fat and salt.",
    benefits:
      "There is no benefit that justifies feeding blue cheese to a pet. Like other cheeses it contains protein and calcium, but it delivers them with a mould toxin risk, a high fat load and a high salt content, and a complete pet diet already provides the nutrients a dog or cat needs. If you want to give a cheesy treat, choose a safer plain option in a tiny amount instead; blue cheese itself should be treated as off-limits in every form, including dressings, dips and cooked dishes.",
    risks:
      "The blue or green veins in Roquefort, Stilton, Gorgonzola and Danish blue come from Penicillium roqueforti or similar moulds, which can produce roquefortine C. Veterinary sources describe roquefortine C as a tremorgenic mycotoxin — one that affects the nervous system — and note dogs may be particularly sensitive to it; the Merck Veterinary Manual lists it among the tremorgenic mycotoxins found in mouldy food, including dairy products. The amount in any given wedge cannot be judged by looking at it, and the mould is cultured through the whole cheese, so it cannot be trimmed off. On top of the toxin, the fat can upset the stomach and may trigger pancreatitis in susceptible dogs, and the salt adds a further burden, especially for small pets or those with heart or kidney disease.",
    symptoms:
      "Signs can appear within hours of eating a significant amount. Early signs include vomiting, diarrhoea, drooling, restlessness and panting, sometimes with a raised body temperature. More serious nervous-system signs are muscle twitching or tremors, an unsteady or stiff gait, agitation, and in severe cases seizures. A single small crumb in a large dog often causes no more than mild stomach upset, but trembling, wobbliness or repeated vomiting after blue cheese should be treated as an emergency rather than watched at home.",
    vet_advice:
      "Keep blue cheese, cheese boards and leftovers out of reach, and check dressings and dips, which may also contain onion or garlic powder. If your pet ate more than a crumb, is small, or shows vomiting, restlessness, twitching or tremors, contact your vet, an emergency clinic, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) straight away; go in immediately if there are tremors or seizures. Do not induce vomiting unless a vet tells you to. Vets may use decontamination, fluids and medication to control tremors and temperature, and earlier treatment gives a better outcome. Because blue cheese is soft and strongly scented, it is easily stolen from boards, salads and crackers, and crumbs in bin bags or compost carry the same mould concerns as a fresh wedge. Store it sealed and out of reach, and clear plates promptly when pets are in the room.",
    alternatives: ["Cottage Cheese", "Mozzarella Cheese", "Carrot"],
    related_food_slugs: ["cheese-cheddar", "brie-cheese", "feta-cheese", "salt"],
    faqs: [
      {
        question: "Can dogs eat blue cheese?",
        answer:
          "No. Blue cheeses such as Roquefort, Stilton and Gorgonzola are ripened with Penicillium mould that can produce roquefortine C, a toxin linked to vomiting, tremors and seizures in dogs. They are also very fatty and salty.",
      },
      {
        question: "Can cats eat blue cheese?",
        answer:
          "No, blue cheese should be kept away from cats as well. It carries the same mould-toxin, fat and salt concerns, and cats have no need for cheese in their diet.",
      },
      {
        question: "How much blue cheese is dangerous for a dog?",
        answer:
          "There is no established safe amount, because the roquefortine C content of a wedge cannot be judged by eye. A crumb in a large dog often causes only mild upset, but call a vet if more than a crumb was eaten, the dog is small, or any trembling appears.",
      },
      {
        question: "Is cooked blue cheese or blue cheese dressing safer?",
        answer:
          "No. The mould is cultured through the whole cheese rather than sitting on the surface, so it cannot be trimmed away, and cooking or diluting it in a dressing does not make it a safe pet food. Dressings may also contain onion or garlic powder.",
      },
      {
        question: "Can puppies or kittens have blue cheese?",
        answer:
          "Never. Puppies and kittens are small, so any toxin, fat and salt is a larger dose for their body weight. Keep cheese boards and leftovers well out of their reach.",
      },
      {
        question: "My dog ate blue cheese — what should I do?",
        answer:
          "Contact your vet, ASPCA Animal Poison Control (888-426-4435) or Pet Poison Helpline (855-764-7661) for advice, and watch closely for vomiting, restlessness, twitching or tremors over the next several hours. Go to an emergency vet immediately if tremors or seizures start, and do not induce vomiting unless told to.",
      },
    ],
  },

  "apple": {
    species_safety: {
      dog: "safe",
      cat: "safe",
      rabbit: "moderation",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "safe",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes — plain apple flesh is a safe, crunchy treat for most dogs and cats in small pieces. Always remove the core, seeds and stem first, and keep portions small because apple is sugary: a whole medium apple has about 19 grams of sugar.",
    benefits:
      "Apple flesh provides fibre, vitamin C, vitamin A, potassium and antioxidants, and it is low in fat. Much of the fibre sits in the peel, so washed peel can stay on for dogs, although some owners peel it for cats and small pets. The crunch makes slices a satisfying low-calorie alternative to fatty commercial treats, and the water content helps it feel filling. It is still only a treat, not a nutrient your pet is missing: a complete dog or cat food already covers daily vitamin needs, and dogs make their own vitamin C. For rabbits, guinea pigs, hamsters and birds it is likewise an occasional sweet extra, not a staple.",
    risks:
      "The seeds contain amygdalin, a cyanogenic compound that can release cyanide when seeds are chewed or crushed. Dose matters: veterinary sources say a dog would need to eat a very large quantity of seeds to be poisoned, and one or two swallowed seeds are unlikely to cause harm — but there is no reason to feed them, so core every apple. The tougher everyday risk is the core itself, which can choke a small dog or, swallowed in a large piece, contribute to a gut blockage; the stem is another small choking hazard. Sugar is the third limit, especially for overweight or diabetic pets, rabbits and guinea pigs, and dwarf hamsters, which are prone to diabetes. Apple pie, sweetened applesauce, apple juice and sugary dried apple add sugar, fat or spices such as nutmeg and should be skipped. Ferrets should not get apple at all: they are obligate carnivores that handle fruit sugar and fibre poorly.",
    symptoms:
      "After too much apple, expect digestive upset rather than poisoning: gas, a bellyache, soft stool or diarrhoea, and sometimes vomiting, usually within a day. Choking looks different — gagging, pawing at the mouth, repeated coughing or difficulty breathing — and needs urgent veterinary help. Repeated vomiting, a swollen or painful belly, straining without passing stool, or refusing food after eating a core can signal a blockage. Cyanide poisoning from a few seeds is very unlikely; if a pet ate many cores or a large amount of seeds and seems weak, breathless or distressed, contact a vet or poison helpline straight away.",
    vet_advice:
      "Wash the apple, cut the flesh away from the core, discard seeds and stem, and slice into bite-size pieces. Treats of all kinds should stay under about 10% of daily calories; the ASPCA suggests snacks nearer 5%. As a cautious starting point, give a small dog one or two thin slices and a large dog up to half a medium apple occasionally, not daily by default. Cats need only a teaspoon-sized piece of chopped flesh, if they are interested at all. Puppies and kittens can have a tiny piece once they are eating solid food, introduced slowly. Plain homemade apple chips — thin cored slices baked with nothing added — are fine in a couple of pieces; avoid shop-bought dried apple with added sugar or preservatives. Horses can have one or two sliced apples, cut small to reduce choke risk; horses with insulin problems or laminitis history need veterinary advice first.",
    alternatives: ["Blueberries", "Pear", "Strawberries"],
    related_food_slugs: ["pear", "banana", "blueberries", "strawberries"],
    faqs: [
      {
        question: "Can dogs eat apples?",
        answer:
          "Yes. Plain apple flesh, sliced and with the core, seeds and stem removed, is a safe low-fat treat for most dogs. Keep it to a slice or two for a small dog and up to half an apple for a large dog, occasionally.",
      },
      {
        question: "Can cats eat apples?",
        answer:
          "Yes, in a tiny amount. A teaspoon-sized piece of plain flesh without seeds or core is fine for most cats, but cats do not need fruit, so a bite is plenty and many cats will ignore it.",
      },
      {
        question: "Are apple seeds poisonous to dogs?",
        answer:
          "They contain amygdalin, which can release cyanide when chewed, but the amount in a few seeds is very small and poisoning would take a very large quantity. Remove seeds and core every time anyway, mainly to avoid choking and blockage.",
      },
      {
        question: "Can dogs eat apple peel?",
        answer:
          "Yes, washed peel is safe for most dogs and holds much of the fibre. Peel it if your dog has a sensitive stomach, and always wash the fruit first to remove dirt and surface residues.",
      },
      {
        question: "Can puppies eat apple?",
        answer:
          "Yes, a tiny piece of cored apple once a puppy is eating solid food. Start with one small cube, watch for loose stool, and count it inside the day's treat allowance rather than adding it on top.",
      },
      {
        question: "My dog ate an apple core — what should I do?",
        answer:
          "Do not panic over the seeds; a single core is very unlikely to cause cyanide poisoning. Watch for gagging, repeated vomiting, belly pain or straining, which can mean the core is causing trouble, and call your vet if any of those appear.",
      },
    ],
  },

  "banana": {
    species_safety: {
      dog: "safe",
      cat: "safe",
      rabbit: "moderation",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "safe",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes — peeled, ripe banana flesh is safe for most dogs and cats as an occasional treat. It is one of the sugariest fruits you can share, so think slices, not whole bananas, and always remove the peel.",
    benefits:
      "Banana brings potassium, vitamin B6, vitamin C, magnesium and fibre, and it is low in fat and sodium compared with many commercial treats. The soft texture suits older dogs, dogs with sore mouths, and hiding a pill in a small mashed piece. A medium banana has roughly 105 calories and about 14 grams of sugar, which is why its benefits come with a strict portion. A healthy dog or cat on complete food is not short of potassium or vitamin C, so banana earns its place through taste and texture, not as a supplement. For rabbits, guinea pigs, hamsters and birds it is likewise a sweet occasional extra in a very small piece.",
    risks:
      "The peel is not toxic, but it is tough and hard to digest; swallowed peel can cause vomiting and, especially in a small dog, an intestinal blockage, so bin it out of reach. Sugar and calories are the main limit in the flesh itself: too much can upset the gut and, fed often, add weight, and diabetic or overweight pets should only have it with veterinary approval. Banana can push stools either way — its soluble fibre may firm loose stool in some dogs, while a large or very ripe portion, or a less ripe banana with more resistant starch, can cause diarrhoea in others or constipation, particularly without enough water. Banana bread and muffins add sugar and butter and sometimes raisins, chocolate, nuts or xylitol, so skip them. Ferrets should not be fed banana: as obligate carnivores they handle fruit sugar poorly.",
    symptoms:
      "After too much banana, the usual signs are gas, vomiting, loose stool or diarrhoea within hours, or the opposite — straining and constipation over the next day or two. A swallowed peel that is causing trouble may show as repeated vomiting, belly pain, loss of appetite or no stool. Those blockage signs, vomiting or diarrhoea lasting more than a day, blood in the stool, or a small pet that stops eating all warrant a call to the vet. A single small piece of flesh causing no signs needs no action beyond returning to normal food.",
    vet_advice:
      "Peel the banana, and slice or mash the flesh so pieces cannot be gulped whole; frozen slices are a cooling treat if cut small. Keep all treats under about 10% of daily calories and do not make banana an everyday habit. As cautious starting points for a healthy adult dog: one or two thin slices for a toy or small dog, up to about a third of a banana for a medium dog, and up to half for a large dog, a few times a week at most. Cats need only a thin slice cut into bits. Puppies can have a little mashed banana once eating solid food, starting with a teaspoon. Plain banana baby food is acceptable only if the label shows banana with no added sugar, sweeteners, onion or garlic; check every label, because some baby-food blends contain onion powder.",
    alternatives: ["Blueberries", "Strawberries", "Watermelon"],
    related_food_slugs: ["apple", "strawberries", "blueberries", "mango"],
    faqs: [
      {
        question: "Can dogs eat bananas?",
        answer:
          "Yes. Peeled ripe banana in small slices is a safe occasional treat for most dogs. A couple of slices suit a small dog and up to half a banana a large dog, a few times a week at most.",
      },
      {
        question: "Can cats eat bananas?",
        answer:
          "Yes, a tiny piece. A thin slice of peeled banana cut into bits is fine for most cats, but it is sugary and cats do not need fruit, so keep it rare and small, especially for overweight cats.",
      },
      {
        question: "Can dogs eat banana peel?",
        answer:
          "No. The peel is not poisonous, but it is hard to digest and can cause vomiting or a gut blockage, particularly in small dogs. Peel every banana and put the peel in a lidded bin.",
      },
      {
        question: "Do bananas cause constipation or diarrhoea in dogs?",
        answer:
          "Either can happen when the portion is too big. Soluble fibre may firm stool in some dogs, while excess sugar and fibre loosen it in others, and less ripe banana can contribute to constipation. Small portions avoid both.",
      },
      {
        question: "Can puppies eat banana?",
        answer:
          "Yes, a little mashed banana once a puppy is eating solid food. Start with about a teaspoon, watch the stool, and keep it occasional because of the sugar.",
      },
      {
        question: "Can dogs eat banana bread or banana baby food?",
        answer:
          "Skip banana bread: it adds sugar and butter and may contain raisins, chocolate or xylitol. Plain banana baby food is fine in a spoonful only if the label lists no added sugar, sweeteners, onion or garlic.",
      },
    ],
  },

  "carrot": {
    species_safety: {
      dog: "safe",
      cat: "safe",
      rabbit: "moderation",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "safe",
      turtle: "safe",
      fish: "unknown",
    },
    short_answer:
      "Yes — plain carrot, raw or cooked, is one of the safest vegetable treats for dogs, and a small piece is fine for cats too. Cut it to a size your pet cannot choke on; that, not toxicity, is the main risk.",
    benefits:
      "Carrots supply beta-carotene, which the body converts to vitamin A, plus potassium and fibre, at very few calories — about four calories in a baby carrot. That makes them a useful crunchy substitute for fatty treats in dogs watching their weight. Chewing raw carrot can help scrape plaque from teeth, although it does not replace brushing or dental care. Cooking softens the carrot and breaks down its cell walls, making more beta-carotene available and suiting senior dogs, puppies and cats that struggle with hard pieces. For rabbits and guinea pigs carrot is a sweet treat rather than a daily vegetable, and for birds and turtles it is a useful vitamin A source in small pieces.",
    risks:
      "Carrot is not toxic to dogs or cats, so the risks are physical and portion-related. Whole carrots, thick sticks and whole baby carrots are a choking hazard, especially for small dogs and dogs that gulp without chewing; large swallowed chunks can also cause vomiting or, rarely, a blockage. Orange flecks in the stool after raw carrot are normal and simply show incomplete chewing. Carrots contain natural sugar, so rabbits, guinea pigs and hamsters should get only small pieces occasionally — dwarf hamsters are prone to diabetes — and diabetic dogs need veterinary approval for regular portions. Seasoned, glazed or buttered carrots, carrot cake, and carrots cooked with onion or garlic are not suitable. Ferrets should not be fed carrot, as obligate carnivores digest vegetables poorly. Frozen-solid carrot divides opinion: some vets suggest cold carrot for teething puppies, while others warn it can choke or damage teeth, so chilled pieces under supervision are the safer middle ground.",
    symptoms:
      "A dog that has eaten too much carrot may show gas, soft stool or orange bits in the stool for a day or two, which usually settles on its own. Choking is the emergency: gagging, pawing at the mouth, repeated coughing, distress or trouble breathing needs immediate veterinary help, and even after a piece comes up a vet check of the mouth and throat is wise. Repeated vomiting, belly pain, straining or refusing food after swallowing a large chunk can signal a blockage. Rabbits or guinea pigs that stop eating after a sugary treat need prompt veterinary attention, as their guts must keep moving.",
    vet_advice:
      "Wash and peel carrots, then cut whole carrots and sticks into bite-size chunks; slice baby carrots lengthwise or into thin coins, especially for small or gulping dogs. Raw carrot gives crunch, while plain steamed or boiled carrot, with no salt, butter or seasoning, is softer and easier to digest. As cautious starting points, one baby carrot a day suits a toy dog, a few coins a small dog, and one or two medium carrots a large dog, counted inside the roughly 10% daily treat allowance. Cats do best with a teaspoon or two of finely chopped cooked carrot. Puppies can have tiny pieces, and a chilled piece can soothe teething under supervision. Horses can have one or two medium carrots cut into sticks; horses with insulin problems or laminitis history need veterinary advice first.",
    alternatives: ["Green Beans", "Cucumber", "Pumpkin"],
    related_food_slugs: ["sweet-potato", "pumpkin", "celery", "peas"],
    faqs: [
      {
        question: "Can dogs eat carrots?",
        answer:
          "Yes. Plain raw or cooked carrot, cut into bite-size pieces, is a safe low-calorie treat for most dogs. One baby carrot suits a toy dog and one or two medium carrots a large dog.",
      },
      {
        question: "Can cats eat carrots?",
        answer:
          "Yes, a small amount. A teaspoon or two of finely chopped plain cooked carrot is fine for most cats; raw carrot is hard for cats to chew, and they gain little from it, so keep it occasional.",
      },
      {
        question: "Are raw or cooked carrots better for dogs?",
        answer:
          "Both are safe. Raw carrot gives crunch that can help teeth, while cooked carrot is softer, easier to digest and releases more beta-carotene. Serve cooked carrot plain, without butter, salt or seasoning.",
      },
      {
        question: "Can puppies eat carrots?",
        answer:
          "Yes, in tiny pieces to prevent choking. A chilled small piece can help a teething puppy under supervision, but avoid rock-hard frozen carrot, which some vets warn can damage teeth.",
      },
      {
        question: "Are baby carrots safe for small dogs?",
        answer:
          "Only cut up. A whole baby carrot is about the size and shape that can lodge in a small or gulping dog's throat, so slice it lengthwise or into thin coins before feeding.",
      },
      {
        question: "How much carrot can rabbits and guinea pigs have?",
        answer:
          "Treat carrot like fruit for them because of its sugar: a small slice or a piece of baby carrot occasionally, not a daily vegetable. Their diet should centre on hay and leafy greens.",
      },
    ],
  },

  "cooked-chicken": {
    species_safety: {
      dog: "safe",
      cat: "safe",
      rabbit: "unsafe",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "unsafe",
      ferret: "safe",
      horse: "unsafe",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes — plain, fully cooked, boneless and skinless chicken is a safe, lean protein treat for most dogs and cats. The danger is never the meat itself but what comes with it: cooked bones, skin, fat and seasoning.",
    benefits:
      "Chicken is a highly digestible source of protein and essential amino acids, which is why it is a main ingredient in many dog and cat foods. Skinless breast is the leanest cut, useful as a high-value training treat, a meal topper, or part of a short bland diet when a vet advises one. For cats, chicken also supplies taurine, an amino acid cats must get from animal tissue, although plain muscle meat alone is not a complete diet: it is low in calcium and some vitamins, and cooking reduces taurine, so it cannot replace complete cat food. Small plain pieces are also suitable occasional protein for ferrets, hamsters and omnivorous turtles, and a tiny piece for pet birds.",
    risks:
      "Never feed cooked chicken bones: cooking makes them brittle, and they splinter into shards that can choke a pet or puncture the mouth, throat, stomach or intestines. Skin and fatty cuts carry a lot of fat, which can cause stomach upset and, in susceptible dogs, pancreatitis. Seasoning is the hidden risk — onion, garlic, chives and leeks, fresh or powdered, are toxic to dogs and cats and damage red blood cells, and heavy salt is harmful too. That rules out most rotisserie and deli chicken, which is typically brined, salted through the meat and seasoned, often with garlic or onion powder; deli slices add sodium and preservatives. Fried chicken and nuggets add oil and coating. Raw chicken carries Salmonella and other bacteria that can sicken pets and people. Some dogs and cats are allergic to chicken — it ranks among the more common food allergens in dogs — so itchy skin, ear infections or recurring gut upset after chicken should be discussed with a vet. Rabbits, guinea pigs and horses are herbivores and should not be fed chicken.",
    symptoms:
      "After plain chicken, most pets show nothing; too much, or fatty skin, may bring vomiting, loose stool or loss of appetite within a day. Signs that need prompt veterinary care include gagging or drooling after eating bone, repeated vomiting, belly pain or swelling, straining, blood in vomit or stool, black stool, lethargy, or refusing food — all possible signs of a lodged or splintered bone or pancreatitis. Pale gums, weakness or dark urine a few days after eating onion- or garlic-seasoned chicken can signal red-blood-cell damage and is urgent. Do not try to make your pet vomit unless a vet tells you to.",
    vet_advice:
      "Cook chicken thoroughly with no salt, oil, butter or seasoning — boiled, poached, baked or grilled — then remove every bone and the skin and cut the meat into small pieces. As cautious starting points for an occasional treat or topper, about a tablespoon suits a dog under about 9 kg, up to a quarter cup a medium dog, and up to half a cup a large dog, counted inside the roughly 10% daily treat allowance unless a vet has built it into a meal plan. Cats need only a tablespoon or two of shredded meat. Puppies and kittens can have a few small shreds once eating solid food. If you share rotisserie chicken at all, check the label for onion and garlic in any form, remove skin and bones, and keep the portion smaller than plain chicken because the meat is salted; when in doubt, skip it and cook plain chicken instead.",
    alternatives: ["Cooked Turkey", "Cooked Beef", "Eggs (Cooked)"],
    related_food_slugs: ["cooked-turkey", "cooked-beef", "eggs-cooked", "lamb-cooked"],
    faqs: [
      {
        question: "Can dogs eat cooked chicken?",
        answer:
          "Yes. Plain, fully cooked, boneless and skinless chicken is a safe lean treat for most dogs — about a tablespoon for a small dog and up to half a cup for a large dog, occasionally.",
      },
      {
        question: "Can cats eat cooked chicken?",
        answer:
          "Yes. A tablespoon or two of plain cooked boneless, skinless chicken is a good treat for most cats. It supplies protein and some taurine but is not a complete diet on its own.",
      },
      {
        question: "Can dogs eat chicken bones?",
        answer:
          "No. Cooked chicken bones splinter into sharp shards that can choke a dog or puncture the gut. Take all meat off the bone, and bin carcasses where your dog cannot reach them.",
      },
      {
        question: "Can dogs eat rotisserie or deli chicken?",
        answer:
          "Best avoided. Rotisserie chicken is usually salted through the meat and seasoned, often with garlic or onion powder, and deli chicken is high in sodium. Plain home-cooked chicken is the safer choice.",
      },
      {
        question: "Can puppies and kittens eat cooked chicken?",
        answer:
          "Yes, a few small shreds of plain cooked boneless chicken once they are eating solid food. Introduce it slowly and watch for loose stool or itching, which can signal sensitivity.",
      },
      {
        question: "My dog ate a cooked chicken bone — what should I do?",
        answer:
          "Call your vet for advice straight away, especially for a small dog or a large piece. Watch for gagging, drooling, repeated vomiting, belly pain, straining or blood in the stool, and do not induce vomiting unless a vet says to.",
      },
    ],
  },

  "eggs-cooked": {
    species_safety: {
      dog: "safe",
      cat: "safe",
      rabbit: "unsafe",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "unsafe",
      ferret: "safe",
      horse: "unsafe",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes — plain, fully cooked egg, hard-boiled or scrambled with nothing added, is a safe and nutritious occasional treat for most dogs and cats. Raw egg is the version to avoid.",
    benefits:
      "Egg is a complete protein, supplying all the essential amino acids, plus fatty acids, riboflavin, selenium, vitamin A, vitamin B12, folate and iron. The white is almost pure lean protein, while the yolk carries most of the fat, calories and fat-soluble vitamins, so a whole egg is richer than it looks: one large egg has roughly 70 to 78 calories and about 5 grams of fat. For cats, cooked egg is a palatable animal-protein treat, though like plain chicken it is not a complete diet by itself. Small plain pieces also suit ferrets, hamsters, pet birds and omnivorous turtles as occasional protein. Because complete pet food already covers these nutrients, egg is best treated as a nutritious extra, not a daily requirement.",
    risks:
      "Cooking is what makes egg safe. Raw egg can carry Salmonella, which can cause fever, vomiting, diarrhoea and lethargy in pets and expose people handling it, and raw egg white contains avidin, a protein that binds the B vitamin biotin; fed often, raw whites can contribute to skin and coat problems, while cooking destroys avidin. Runny yolks carry the same bacterial risk as raw egg, so cook egg through. Butter, oil, salt, cheese, bacon and especially onion, garlic or chives turn a safe food into a risky one, ruling out most omelettes and devilled eggs. The yolk's fat can upset sensitive stomachs and is a concern for dogs with pancreatitis or high blood fats, who may do better with cooked white only, if their vet agrees. Dietary cholesterol does not affect dogs as it does people, so fat and calories, not cholesterol, are the practical limit. Egg allergy is uncommon but real, showing as itching, ear infections or gut upset. Whole or broken shell has sharp edges that can injure the throat or gut; shell is mostly calcium carbonate, but a pet on complete food does not need extra calcium, so skip it unless a vet advises finely ground, heat-treated shell for a specific diet. Rabbits, guinea pigs and horses should not be fed egg.",
    symptoms:
      "Too much egg usually means gas, soft stool or vomiting within a day. After raw egg, watch over the next few days for fever, vomiting, diarrhoea and lethargy, which can indicate salmonellosis, and call a vet if they appear, particularly for puppies, kittens, older pets or households with vulnerable people. Repeated vomiting, belly pain, hunched posture or refusing food after a fatty egg dish can signal pancreatitis and needs prompt care. Itching, hives, swelling or ear flare-ups after egg suggest allergy; stop feeding it and discuss it with your vet.",
    vet_advice:
      "Hard-boil egg or scramble it in a dry non-stick pan, fully cooked, with no butter, oil, salt, milk or seasoning, then cool and chop it. Count egg inside the roughly 10% daily treat allowance. As cautious starting points, a quarter of a large egg suits a toy or small dog, half an egg a medium dog, and one whole egg a large dog, once or twice a week rather than daily. Cats need only a tablespoon or two of chopped egg. Puppies and kittens can have a small amount of plain cooked egg once eating solid food, introduced slowly. For a dog that must avoid fat, ask your vet about cooked egg white only. Peel hard-boiled eggs fully and bin the shell where pets cannot raid it.",
    alternatives: ["Cooked Chicken", "Cooked Turkey", "Sardines (in Water)"],
    related_food_slugs: ["cooked-chicken", "liver-beef-chicken", "cooked-salmon", "sardines-in-water"],
    faqs: [
      {
        question: "Can dogs eat cooked eggs?",
        answer:
          "Yes. Plain hard-boiled or scrambled egg, fully cooked with no butter, salt or seasoning, is a safe occasional treat — about a quarter egg for a small dog and one whole egg for a large dog.",
      },
      {
        question: "Can cats eat cooked eggs?",
        answer:
          "Yes. A tablespoon or two of plain fully cooked egg is a good protein treat for most cats. Never serve it raw, and do not add butter, salt or seasoning.",
      },
      {
        question: "Can dogs eat raw eggs?",
        answer:
          "No, it is not recommended. Raw egg can carry Salmonella and its white contains avidin, which blocks biotin absorption. Cooking removes both risks and keeps the nutrition.",
      },
      {
        question: "Can dogs eat eggshells for calcium?",
        answer:
          "It is best skipped. Broken shell has sharp edges, and a dog on complete food already gets enough calcium. Only use finely ground, heat-treated shell if a vet advises it for a specific diet.",
      },
      {
        question: "Can puppies and kittens eat cooked egg?",
        answer:
          "Yes, a small amount of plain fully cooked egg once they are eating solid food. Start with a teaspoon or two, watch for loose stool or itching, and keep it occasional.",
      },
      {
        question: "How often can dogs eat eggs?",
        answer:
          "Once or twice a week is a sensible rhythm for most healthy dogs, in the portion for their size. Egg is calorie-dense, so count it in the day's treats rather than adding it on top.",
      },
    ],
  },

  "cheese-cheddar": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "unsafe",
      bird: "unsafe",
      hamster: "moderation",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "unsafe",
      turtle: "unsafe",
      fish: "unknown",
    },
    short_answer:
      "Plain cheddar is an occasional treat for most dogs and cats, not a health food. Aged cheddar is very low in lactose, but it is roughly one-third fat, salty and calorie-dense, so only a tiny cube or a few shreds. Never give flavoured cheddar, or cheese with onion, garlic or chives.",
    benefits:
      "Cheddar provides concentrated protein and calcium, and because it is aged, most of its lactose is lost during cheesemaking, which is why many dogs and cats tolerate a small cube better than milk. The ASPCA lists a small cube of cheese as a suitable snack or pill disguise, offered sparingly. That usefulness is practical rather than nutritional: a complete pet food already supplies calcium and protein, and cheddar adds far more fat and sodium than a pet needs. Lower-fat plain options such as mozzarella or cottage cheese are generally better choices if cheese is used at all, though cottage cheese can contain more lactose.",
    risks:
      "The main risks are fat, salt and lactose. Overfeeding high-fat cheese can cause weight gain and, in susceptible dogs, pancreatitis, a serious inflammation of the pancreas. Pets produce little lactase, so dairy can cause gas and diarrhoea, and severely lactose-intolerant animals may react even to small amounts. Flavoured cheddars and cheese dishes may contain onion, garlic or chives, which are toxic to dogs and cats, and blue or mouldy cheese should never be fed. Rabbits, guinea pigs, ferrets, horses, turtles and birds should not be given cheddar: herbivores are not adapted to dairy, ferrets are lactose-intolerant obligate carnivores, adult horses digest dairy poorly, turtles lack lactase, and birds do not produce lactase.",
    symptoms:
      "Mild intolerance usually shows as gas, bloating, loose stools or vomiting within hours of eating cheese. Larger fatty servings can cause repeated vomiting, diarrhoea, loss of appetite and abdominal pain, which may signal pancreatitis and needs prompt veterinary care. Excess salt can increase thirst and urination; in large amounts salt poisoning can cause vomiting, tremors and seizures. If cheese contained onion, garlic or chives, watch for lethargy, pale gums, rapid breathing or collapse over the following days and contact a vet immediately, as red-blood-cell damage can be delayed.",
    vet_advice:
      "Serve plain cheddar only, in crumbs rather than slices, and count it inside the treat budget: all treats together should stay under about 10% of daily calories. A pea-sized piece is enough for a small dog or a cat, a small die-sized cube for a medium dog, and one or two such cubes for a large dog, only occasionally. The first time, give a tiny piece and watch stools for a day. Skip cheddar for pets with pancreatitis, obesity, dairy allergy, kidney or heart disease, or a prescription diet unless your vet agrees. If a pet eats a large amount, or any onion/garlic cheese, call your vet or a poison helpline; do not induce vomiting unless a vet tells you to.",
    alternatives: ["Cottage Cheese", "Mozzarella Cheese", "Carrot"],
    related_food_slugs: ["cottage-cheese", "mozzarella-cheese", "cooked-chicken"],
    faqs: [
      {
        question: "Can dogs eat cheddar cheese?",
        answer:
          "Yes, most dogs can have a small cube of plain cheddar occasionally. It is low in lactose but high in fat and salt, so keep portions tiny and avoid flavoured varieties or cheese containing onion, garlic or chives.",
      },
      {
        question: "Can cats eat cheddar cheese?",
        answer:
          "A pea-sized piece of plain hard cheddar is tolerated by many cats, but it is not needed in their diet. Many adult cats are lactose-intolerant, so stop if it causes gas, vomiting or loose stools.",
      },
      {
        question: "How much cheddar can I give my dog?",
        answer:
          "Think crumbs, not slices: a pea-sized piece for small dogs, a die-sized cube for medium dogs and one or two cubes for large dogs, occasionally. Keep all treats under about 10% of daily calories.",
      },
      {
        question: "Is cheddar safe for puppies and kittens?",
        answer:
          "Tiny pieces are sometimes used in puppy training, but cheese is rich and can upset young stomachs. Introduce only a crumb, watch for loose stools, and rely on complete puppy or kitten food for nutrition.",
      },
      {
        question: "Why is cheddar easier to tolerate than milk?",
        answer:
          "Ageing removes most lactose from cheddar, while milk contains much more. Pets have little lactase, the enzyme that digests lactose, so milk commonly causes diarrhoea even when a small cheese cube does not.",
      },
      {
        question: "My dog ate a lot of cheddar. What should I do?",
        answer:
          "Check whether it was plain or contained onion, garlic, chives or mould, and note roughly how much was eaten. Call your vet for advice, especially for vomiting, abdominal pain or lethargy, and do not induce vomiting unless instructed.",
      },
    ],
  },

  "peanut-butter-xylitol-free": {
    species_safety: {
      dog: "moderation",
      cat: "unsafe",
      rabbit: "unsafe",
      bird: "moderation",
      hamster: "unsafe",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "unknown",
      fish: "unknown",
    },
    short_answer:
      "Plain peanut butter with absolutely no xylitol (also called birch sugar) can be an occasional treat for dogs, in small measured amounts. Xylitol in some sugar-free, low-sugar and high-protein peanut butters is an emergency poison for dogs. Cats gain nothing from peanut butter and it is best kept away from them.",
    benefits:
      "Xylitol-free peanut butter is energy-dense, providing fat, plant protein, niacin and vitamin E, and its sticky texture makes it useful for hiding pills or filling a puzzle toy for dogs. The ASPCA accepts peanut butter for pets in small quantities while warning about xylitol and fat. Those benefits are modest: peanut butter is about half fat by weight, so a tablespoon carries roughly 90-100 calories, a large share of a small dog's day. Choose a jar listing peanuts only, ideally unsalted and unsweetened, and treat it as a flavouring rather than a food group.",
    risks:
      "Xylitol is the central danger. In dogs it triggers a rapid insulin surge, blood sugar can crash within 10 to 60 minutes, and larger doses can cause liver failure over the following days. It may be labelled birch sugar, wood sugar, birch bark extract or E967, so read the full ingredient list of every new jar, even a familiar brand, because formulas change. Other sweeteners such as erythritol, sorbitol, stevia and sucralose do not cause the same insulin surge, but sweetened spreads are still unsuitable. Salt, added sugar and high fat add risks of thirst, weight gain, stomach upset and pancreatitis. Mouldy peanuts can carry aflatoxin, a liver toxin, so discard old or musty-smelling product. Rabbits, guinea pigs and hamsters should not get peanut butter; it is fatty, sticky in cheek pouches, and nuts are not recommended for rabbits or guinea pigs. Ferrets, as obligate carnivores, should not be fed sugary plant spreads.",
    symptoms:
      "After xylitol, dogs may vomit, become weak, wobbly or unusually quiet, stagger, tremble, collapse or have seizures, often within an hour. Liver injury can follow later, with loss of appetite, vomiting, jaundice (yellow gums or eyes) or bruising. A large serving of ordinary peanut butter more typically causes vomiting, diarrhoea, gas and abdominal discomfort; repeated vomiting, pain or refusal to eat needs veterinary assessment for pancreatitis. Aflatoxin poisoning from mouldy peanuts can cause sluggishness, appetite loss, vomiting, jaundice, bruising and diarrhoea.",
    vet_advice:
      "Before any serving, confirm the ingredients contain no xylitol or birch sugar; if in doubt, do not feed it. For dogs, use a smear rather than a spoonful: about half a teaspoon for a small dog and up to a tablespoon only for a large dog, occasionally and within the 10% daily treat-calorie limit. Spread it thinly so it cannot form a sticky bolus. If a dog or cat eats peanut butter that contains, or might contain, xylitol, call your vet, an emergency clinic or a poison helpline immediately, even if the pet looks normal, and take the jar with you. Do not wait for symptoms and do not induce vomiting unless a vet instructs you.",
    alternatives: ["Pumpkin", "Blueberries", "Carrot"],
    related_food_slugs: ["pumpkin", "blueberries", "apple"],
    faqs: [
      {
        question: "Can dogs eat peanut butter?",
        answer:
          "Yes, in small amounts, but only plain peanut butter with no xylitol or birch sugar. Check every jar's ingredient list, choose unsalted and unsweetened where possible, and keep portions small because it is very high in fat.",
      },
      {
        question: "Can cats eat peanut butter?",
        answer:
          "It is best not to offer it. Plain xylitol-free peanut butter is not usually toxic to cats, but PetMD notes it is empty calories with no nutritional value for an obligate carnivore and is high in fat.",
      },
      {
        question: "How much peanut butter can a dog have?",
        answer:
          "A thin smear is enough: roughly half a teaspoon for a small dog and up to a tablespoon for a large dog, occasionally. Count it within treats totalling no more than about 10% of daily calories.",
      },
      {
        question: "What is birch sugar and why does it matter?",
        answer:
          "Birch sugar is another name for xylitol, the sweetener that can crash a dog's blood sugar and damage the liver. Wood sugar, birch bark extract and E967 mean the same danger, so reject any jar listing them.",
      },
      {
        question: "Are other sweeteners in peanut butter safe for dogs?",
        answer:
          "Erythritol, sorbitol, stevia and sucralose do not trigger xylitol's insulin surge, though large amounts can upset the stomach. Still choose plain unsweetened peanut butter, and recheck labels because blends may also contain xylitol.",
      },
      {
        question: "My dog ate peanut butter with xylitol. What should I do?",
        answer:
          "Treat it as an emergency: call your vet, an emergency clinic or a poison helpline now, even without symptoms, and bring the jar. Do not induce vomiting unless a vet tells you to.",
      },
    ],
  },

  "pumpkin": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "moderation",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "safe",
      fish: "unknown",
    },
    short_answer:
      "Plain cooked pumpkin or 100% canned pumpkin puree is a safe, fibre-rich occasional treat for dogs and cats. Pumpkin pie filling and pumpkin pie are different products, with sugar, fat and spices, and must not be fed. Always check that the can lists pumpkin and nothing else.",
    benefits:
      "Pumpkin is low in calories and fat, and its soluble fibre absorbs water and adds bulk to stool, which is why vets often suggest a spoonful for mild digestive irregularity in dogs and cats. It also supplies beta-carotene, which the body converts to vitamin A, plus vitamins C and E and potassium. The ASPCA lists cooked canned pumpkin among pet-safe vegetables, and the AKC describes plain pumpkin as a healthy food that can help with both loose stools and constipation. A tablespoon of plain canned pumpkin has only about five calories, so it adds fibre without much energy.",
    risks:
      "Plain pumpkin itself is not toxic, but too much fibre at once can cause gas, loose stools or diarrhoea, especially in small pets. Raw pumpkin flesh is harder to digest, and rind, stem and large pieces can be a choking or blockage risk; mouldy carved pumpkins should never be fed. The serious trap is pumpkin pie filling or pie mix, which contains added sugar and spices such as nutmeg and may contain xylitol, which is toxic to dogs; pumpkin pie adds fat and dairy that can trigger digestive upset or pancreatitis. Ferrets should not be fed pumpkin, as obligate carnivores they cannot use plant carbohydrate and fibre properly. Rabbits and guinea pigs can have only a small piece occasionally because pumpkin is starchy and sugary for them.",
    symptoms:
      "After too much plain pumpkin, expect gas, softer stools or diarrhoea that settles once feeding stops. Persistent diarrhoea, vomiting, loss of appetite or lethargy warrants a vet visit, particularly in puppies, kittens and small mammals that dehydrate quickly. If a dog ate pie filling, check the label for xylitol or birch sugar: weakness, wobbliness, vomiting, trembling or collapse within an hour is an emergency. Nutmeg in larger quantities can cause stomach upset, disorientation and a racing heart. Any pet that stops eating, strains, or has a swollen abdomen after eating rind or stem needs urgent care.",
    vet_advice:
      "Use plain cooked pumpkin with skin, seeds and stem removed, or canned puree labelled 100% pumpkin, with no salt, sugar or spices. Start small: one to two teaspoons for a small dog or a cat, one to two tablespoons for a medium dog, and two to four tablespoons for a large dog, mixed into food. The AKC mentions one to four tablespoons per meal for mild digestive upset in dogs, starting at the low end. Introduce gradually over several days, keep treats under about 10% of daily calories, and ask your vet before using pumpkin repeatedly for ongoing stool problems, since it does not diagnose the cause.",
    alternatives: ["Sweet Potato", "Carrot", "Green Beans"],
    related_food_slugs: ["sweet-potato", "carrot", "green-beans"],
    faqs: [
      {
        question: "Can dogs eat pumpkin?",
        answer:
          "Yes, plain cooked pumpkin or 100% canned pumpkin puree is safe for most dogs in small amounts. Never use pumpkin pie filling or pie mix, which contain sugar, spices and sometimes xylitol.",
      },
      {
        question: "Can cats eat pumpkin?",
        answer:
          "Yes, a teaspoon or so of plain pumpkin puree mixed into food is generally safe for cats and adds fibre. Avoid pie filling, spices and sweetened products, and stop if stools become looser.",
      },
      {
        question: "How much pumpkin can I give my dog?",
        answer:
          "Start with one to two teaspoons for small dogs, one to two tablespoons for medium dogs and up to four tablespoons for large dogs. Increase gradually, and keep all treats under about 10% of daily calories.",
      },
      {
        question: "Can dogs eat raw pumpkin, rind or seeds?",
        answer:
          "Cooked flesh is the safe choice. Raw pumpkin is harder to digest, and rind and stem can choke or block the gut. A few plain seeds are not the main concern, but flesh without seeds is simplest.",
      },
      {
        question: "Can puppies and kittens eat pumpkin?",
        answer:
          "A tiny amount of plain puree is usually tolerated once a puppy or kitten is eating solid food, but introduce it slowly and watch stools. Ask your vet first for very young, unwell or underweight animals.",
      },
      {
        question: "My dog ate pumpkin pie filling. What should I do?",
        answer:
          "Read the label immediately for xylitol or birch sugar and call your vet or a poison helpline if either is listed, or if your dog vomits, wobbles or becomes lethargic. Do not induce vomiting unless a vet advises it.",
      },
    ],
  },

  "sweet-potato": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "unsafe",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "unsafe",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Plain cooked, peeled sweet potato is a safe occasional treat for dogs and a tiny taste for cats. It must never be fed raw to dogs, and holiday dishes with butter, sugar, marshmallow or nutmeg are unsuitable. Cook it until soft, serve it plain, and keep portions small.",
    benefits:
      "Sweet potato is low in fat and rich in dietary fibre, beta-carotene (converted to vitamin A), vitamins B6 and C, potassium, calcium and iron. The AKC notes that fibre helps the digestive system function and that vitamin A supports eyes, muscles, nerves and skin. Cooked sweet potato is also a common carbohydrate ingredient in commercial dog foods. For birds, cooked sweet potato is a valued vitamin A source. Even so, a pet eating a complete diet does not need sweet potato as a supplement; its role is a wholesome treat, and its natural sugars and starch mean more is not better.",
    risks:
      "Raw sweet potato is the key hazard for dogs: the AKC says never to feed it raw because it is hard to chew, can upset the stomach and may cause intestinal blockage, and hard chunks can choke. Skin is not toxic but is harder to digest, so peel it. Too much sweet potato adds calories and sugar, can loosen stools, and over time excess vitamin A from large amounts can contribute to bone and muscle weakness, so it should not become a major part of the diet without veterinary nutrition advice. Candied yams, pie and casseroles add sugar, butter, marshmallow and nutmeg. Rabbits and guinea pigs should avoid sweet potato because its starch and sugar disturb their gut; ferrets, as obligate carnivores, should not be fed plant carbohydrate.",
    symptoms:
      "A dog that eats raw chunks may gag, drool, vomit, develop gas or diarrhoea, or show signs of blockage such as repeated vomiting, loss of appetite, abdominal pain, straining or lethargy, which needs urgent veterinary care. Too much cooked sweet potato usually causes soft stools and gas that settle when feeding stops. If a sweetened dish was eaten, check for xylitol or birch sugar in sugar-free versions: weakness, wobbliness or collapse within an hour is an emergency. Persistent vomiting, diarrhoea, refusal to eat or marked lethargy in any species should prompt a vet call the same day.",
    vet_advice:
      "Bake, boil, steam or microwave sweet potato until completely soft, remove the skin, let it cool, and serve plain with no butter, oil, salt, sugar or seasoning, mashed or in small cubes. Start with a teaspoon for a small dog or cat, about a tablespoon for a medium dog and two to three tablespoons for a large dog, occasionally and within the 10% daily treat-calorie limit. Introduce one new food at a time and watch stools for a day. Ask your vet before feeding sweet potato regularly to a pet with diabetes, obesity, kidney disease or a prescription diet, and never use it to replace balanced pet food.",
    alternatives: ["Pumpkin", "Carrot", "Green Beans"],
    related_food_slugs: ["pumpkin", "carrot", "blueberries"],
    faqs: [
      {
        question: "Can dogs eat sweet potato?",
        answer:
          "Yes, plain cooked and peeled sweet potato is safe for most dogs in small amounts. The AKC advises cooking it until soft, removing the skin and serving it without butter, sugar, salt or spices.",
      },
      {
        question: "Can cats eat sweet potato?",
        answer:
          "A teaspoon of plain cooked sweet potato is generally safe for cats, though they have no nutritional need for it. Keep it occasional, avoid seasoned dishes, and stop if it causes loose stools.",
      },
      {
        question: "Can dogs eat raw sweet potato?",
        answer:
          "No. Raw sweet potato is hard to chew and digest, can upset the stomach, and chunks can choke a dog or block the intestines. Always cook it until soft and peel it before serving.",
      },
      {
        question: "How much sweet potato can a dog have?",
        answer:
          "Start with a teaspoon for small dogs, about a tablespoon for medium dogs and two to three tablespoons for large dogs, occasionally. Keep all treats under about 10% of daily calories.",
      },
      {
        question: "Can puppies and kittens eat sweet potato?",
        answer:
          "A tiny amount of plain cooked, mashed sweet potato is usually tolerated once they eat solid food, but introduce it slowly. Complete puppy or kitten food, not vegetables, should supply their nutrition.",
      },
      {
        question: "My dog ate raw sweet potato. What should I do?",
        answer:
          "Note how much was eaten and watch for gagging, vomiting, appetite loss, abdominal pain or straining. Call your vet promptly if any of these appear, or straight away if a large chunk is missing.",
      },
    ],
  },

  "blueberries": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "moderation",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Plain fresh or frozen blueberries are a safe, low-calorie occasional treat for dogs and a tiny treat for cats. Wash them first and halve them for very small dogs, because the round shape can be a choking risk. Sweetened, dried or baked blueberry products are not suitable.",
    benefits:
      "Blueberries provide fibre, vitamin C, vitamin K, manganese and phytochemicals, and they are best known for anthocyanin antioxidants, the pigments that give them their deep blue colour. The AKC notes that antioxidants help fight free radicals and that research suggests they may help reduce effects of brain ageing in dogs, while the ASPCA lists blueberries among pet-safe fruits. At roughly 57 calories per 100 grams, with about 2.4 grams of fibre, a few berries add very few calories. That makes them a smarter training reward than fatty treats, though the amounts a pet eats are too small to act as a supplement.",
    risks:
      "Blueberries contain no known toxin for dogs or cats, so the risks are size, quantity and preparation. Whole berries, especially frozen ones, can choke very small dogs, flat-faced breeds and dogs that gulp without chewing. Too many berries add fruit sugar and fibre, causing gas, stomach upset or diarrhoea, and sugary fruit is best avoided or strictly limited for pets with diabetes or obesity. Dried blueberries concentrate sugar, while muffins, yoghurts and desserts may contain added sugar, fat or xylitol. Ferrets should not be fed blueberries: as obligate carnivores they cannot use fruit sugars and plant fibre, and sugary foods are linked to pancreatic problems in ferrets. Rabbits, guinea pigs and hamsters may have only a berry or half occasionally because of sugar.",
    symptoms:
      "Choking is the urgent sign to recognise: pawing at the mouth, gagging, drooling, laboured breathing or blue-tinged gums needs immediate emergency veterinary help. After eating too many berries, pets may develop gas, vomiting, loose stools or diarrhoea within hours, usually settling within a day once feeding stops. Seek veterinary advice if diarrhoea is bloody, vomiting repeats, appetite is lost, or signs persist beyond 24 hours, and sooner for puppies, kittens and small mammals. If a baked or sugar-free blueberry product was eaten, check for xylitol: weakness or wobbliness within an hour is an emergency.",
    vet_advice:
      "Wash fresh berries, remove stems, and serve plain; frozen berries are fine for larger dogs but should be thawed or halved for small ones. The AKC suggests a few berries as an occasional treat: about two to three for a small dog, three to five for a medium dog and several more for a large dog, starting with one or two the first time. Cats need only a berry or two occasionally, cut up. Keep all treats under about 10% of daily calories, hand berries over one at a time to fast eaters, and ask your vet before offering fruit to a diabetic pet or one on a prescription diet.",
    alternatives: ["Strawberries", "Apple", "Banana"],
    related_food_slugs: ["strawberries", "apple", "banana"],
    faqs: [
      {
        question: "Can dogs eat blueberries?",
        answer:
          "Yes, plain fresh or frozen blueberries are safe for most dogs in moderation. Wash them first, halve them for very small dogs, and avoid dried, sweetened or baked blueberry products.",
      },
      {
        question: "Can cats eat blueberries?",
        answer:
          "A berry or two, washed and cut up, is generally safe for cats as an occasional treat, though cats gain little nutrition from fruit. Avoid sweetened products and stop if stools loosen.",
      },
      {
        question: "How many blueberries can a dog have?",
        answer:
          "A few are enough: about two to three for small dogs, three to five for medium dogs and several more for large dogs, occasionally. Keep all treats under about 10% of daily calories.",
      },
      {
        question: "Are frozen blueberries safe for dogs?",
        answer:
          "Yes, the AKC accepts fresh or frozen blueberries. Frozen berries are firmer, so thaw or halve them for small dogs, flat-faced breeds and dogs that gulp, to reduce choking risk.",
      },
      {
        question: "Can puppies and kittens eat blueberries?",
        answer:
          "Puppies can have a halved blueberry or two once eating solid food, introduced gradually and sized to prevent choking. Kittens need only a tiny piece, if any; complete kitten food comes first.",
      },
      {
        question: "My dog ate a lot of blueberries. What should I do?",
        answer:
          "Plain blueberries are not toxic, so watch for gas, vomiting or diarrhoea and offer water. Call your vet if signs are severe, bloody or last over a day, or if the product contained xylitol.",
      },
    ],
  },

  "strawberries": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "moderation",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes, in moderation. Fresh, washed strawberries with the green tops removed are a safe occasional treat for most dogs and cats, and the ASPCA lists the strawberry plant as non-toxic to dogs, cats and horses. The limits are sugar, portion size and processed products, not the fresh fruit itself.",
    benefits:
      "Strawberries are low in calories and provide fibre, vitamin C and antioxidants, according to the AKC. That makes a few slices a lighter sweet treat than many commercial biscuits. They are not a nutritional necessity: a complete dog or cat food already supplies daily vitamins, and dogs make their own vitamin C. For rabbits, guinea pigs, hamsters, birds and turtles, strawberry is likewise only an occasional sweet extra, because fruit sugar can displace hay, pellets or other staple foods. Do not feed strawberries expecting whiter teeth. The malic-acid whitening claim is repeated online, but we found no veterinary study showing that eating strawberries meaningfully whitens a dog's teeth; brushing and dental checks do that work.",
    risks:
      "Natural sugar is the main limit, especially for diabetic, overweight or sensitive-stomached pets. Whole berries can choke a small dog, so slice or mash them. Stems and leaves are not toxic, but the AKC notes they can cause stomach upset, so remove the tops. The serious hazard is processed strawberry food: canned berries, syrup, jam, yoghurt, ice cream and sugar-free products may contain added sugar or xylitol, also called birch sugar. Xylitol is highly toxic to dogs; it triggers insulin release, causing low blood sugar, and larger amounts can injure the liver. Ferrets should not be given fruit because they are obligate carnivores with little ability to use plant sugar and fibre. Rare strawberry sensitivity is also possible.",
    symptoms:
      "Too much fresh strawberry usually causes gas, loose stools, diarrhoea or vomiting within a day. Itching, swelling or repeated digestive upset after a first taste may indicate sensitivity and means stop and ask a vet. Choking signs — gagging, pawing at the mouth, coughing or difficulty breathing — need urgent help. Xylitol is different and far more urgent: vomiting, weakness, wobbling, tremors, seizures or collapse can begin within minutes to hours, and liver injury may follow later. Do not wait for signs if a dog may have eaten a xylitol product.",
    vet_advice:
      "Wash berries thoroughly, remove stems and leaves, and cut them small. The AKC suggests one to three strawberries a day as a starting point for most dogs, with smaller dogs having less, and all treats together staying under 10% of daily calories; treat that as an occasional portion, not a daily habit. Start with one slice the first time and watch the stool. Cats need only a tiny piece, such as part of a small berry, if interested. Puppies and kittens already eating solid food can have a very small piece occasionally. Plain frozen slices are fine once cut small. If a dog eats a product that may contain xylitol, keep the packaging, note the amount and call a vet or poison helpline immediately; do not induce vomiting unless a vet tells you to.",
    alternatives: ["Blueberries", "Apple", "Pear"],
    related_food_slugs: ["blueberries", "apple", "raspberries"],
    faqs: [
      {
        question: "Can dogs eat strawberries?",
        answer:
          "Yes, fresh strawberries in moderation. Wash them, remove the green tops and slice or mash them so a small dog cannot choke. One to three berries is the AKC starting point for most dogs, with less for small dogs.",
      },
      {
        question: "Can cats eat strawberries?",
        answer:
          "Yes, a tiny piece of fresh strawberry is generally safe for a healthy cat, with the top removed. Cats do not need fruit, so keep it to an occasional taste and skip it for diabetic cats unless a vet agrees.",
      },
      {
        question: "Can dogs eat strawberry leaves or tops?",
        answer:
          "They are not toxic, and the ASPCA lists the plant as non-toxic, but stems and leaves can upset the stomach. Remove them before serving; a stray leaf is not normally an emergency.",
      },
      {
        question: "How many strawberries can a puppy eat?",
        answer:
          "Only a very small piece at first, once the puppy is eating solid food, and only occasionally. Puppies have sensitive stomachs, so stop if stools loosen and keep all treats within the daily treat allowance.",
      },
      {
        question: "Do strawberries whiten a dog's teeth?",
        answer:
          "There is no good veterinary evidence that eating strawberries whitens teeth, despite the popular malic-acid claim. Feed them, if at all, as a low-calorie treat, and rely on toothbrushing and vet dental checks for teeth.",
      },
      {
        question: "My dog ate strawberry jam or yoghurt — what should I do?",
        answer:
          "Check the label at once for xylitol or birch sugar. If it contains xylitol, or you cannot tell, call a vet or poison helpline immediately and keep the packaging; do not wait for symptoms or induce vomiting unless instructed.",
      },
    ],
  },

  "cucumber": {
    species_safety: {
      dog: "safe",
      cat: "moderation",
      rabbit: "moderation",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes. Plain fresh cucumber, washed and cut into small pieces, is a safe, very low-calorie crunchy treat for most dogs, and a tiny occasional taste for cats. Pickles are a different food and should not be fed because of salt and seasonings.",
    benefits:
      "Cucumber is about 96% water, fat-free and very low in sodium, with roughly 8 calories in half a cup of slices, according to the AKC. That makes it useful as a hydrating, filling reward for dogs that need to lose weight, provided it replaces higher-calorie treats rather than simply adding to them. It offers some fibre and small amounts of vitamins and minerals, but the peel and flesh are mostly water, so it should not be presented as a nutrient boost or a substitute for drinking water. Rabbits, guinea pigs, hamsters, birds, horses and turtles may also have small plain pieces, but for herbivores it must not displace hay and leafy greens.",
    risks:
      "The AKC names two main risks for dogs: overeating and choking. Too much cucumber, or a sudden large serving, can cause gastrointestinal upset, especially in a dog unused to it. A whole cucumber or large chunk is hard to chew safely, particularly for small dogs and fast eaters. Skin and seeds are generally safe for dogs when pieces are small; peeling is optional, though some owners peel it for cats and small pets. Pickles, brine, tzatziki, salads and dressed cucumber are not safe treats: they add salt and may contain garlic or onion, which damage red blood cells in dogs and cats. Ferrets should not be fed cucumber because vegetables do not suit an obligate carnivore's digestion.",
    symptoms:
      "After too much cucumber, expect mild signs such as gas, a gurgling stomach, soft stool, diarrhoea or occasional vomiting, usually settling within a day. Repeated vomiting, refusal to eat, a painful or swollen belly, or straining without passing stool needs veterinary advice. Gagging, pawing at the mouth or difficulty breathing after a large piece suggests choking and is urgent. If a pet eats many pickles, drinks brine, or eats a garlic- or onion-containing dip, call a vet or poison helpline for advice rather than waiting, because salt and allium seasonings change the risk.",
    vet_advice:
      "Wash cucumber thoroughly and slice it thinly or cut it into bite-size pieces matched to the pet. Start with one or two small slices for a small dog and a few slices for a large dog, keeping all treats under 10% of daily calories; cucumber's low calories do not justify unlimited amounts because the water and fibre can loosen stools. Serve it plain and raw — cooking is unnecessary — with no salt, oil or dressing. Cats need only one or two tiny pieces occasionally. Puppies and kittens on solid food can try a pea-sized piece. For rabbits and guinea pigs, offer a small slice as part of, not instead of, their usual greens, and remove uneaten fresh food before it spoils.",
    alternatives: ["Carrot", "Celery", "Zucchini"],
    related_food_slugs: ["carrot", "celery", "zucchini"],
    faqs: [
      {
        question: "Can dogs eat cucumber?",
        answer:
          "Yes. Plain, washed cucumber cut into small pieces is safe for most dogs and very low in calories. Start with a few slices and keep all treats under 10% of daily calories.",
      },
      {
        question: "Can cats eat cucumber?",
        answer:
          "A tiny piece of plain cucumber is generally safe for a healthy cat, but cats do not need vegetables. Offer one or two small pieces occasionally and never pickles or dressed cucumber.",
      },
      {
        question: "Can dogs eat cucumber skin and seeds?",
        answer:
          "Yes, the AKC says both skin and seeds are generally safe for dogs. Wash the cucumber well and cut it small; peeling is optional if your dog prefers it peeled.",
      },
      {
        question: "How much cucumber can a dog eat?",
        answer:
          "A few small slices is plenty for most dogs: one or two for a small dog, a small handful for a large dog, occasionally. Too much at once can cause loose stools despite the low calories.",
      },
      {
        question: "Can dogs eat pickles?",
        answer:
          "No. Pickles contain added salt and spices and may contain garlic or onion, so the AKC advises avoiding them. A single bite is unlikely to poison a healthy dog, but a large amount or brine warrants a vet call.",
      },
      {
        question: "Can puppies eat cucumber?",
        answer:
          "Yes, once eating solid food, a puppy can have a tiny plain piece cut very small. Introduce it slowly, watch the stool, and never give a whole cucumber or large chunk that could choke.",
      },
    ],
  },

  "green-beans": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "unknown",
      bird: "safe",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes, in moderation. Plain green beans — fresh, frozen, raw in small chopped pieces, or lightly steamed or boiled with nothing added — are a safe low-calorie treat for most dogs and a tiny occasional taste for cats. Salted canned beans and seasoned dishes are not suitable.",
    benefits:
      "Green beans provide fibre, vitamins A, C and K, iron and magnesium, according to veterinarians quoted by the AKC, while adding few calories. Their bulk and fibre can help a dog feel fuller, which is why vets sometimes use them as a treat swap in a weight-management plan. That does not make the popular 'green bean diet' safe to improvise: replacing a large part of a complete food with beans dilutes protein and essential nutrients. Use beans to replace biscuits, or ask a vet how much meal, if any, to substitute. For guinea pigs, hamsters, birds, horses and turtles, a small plain piece can add variety, but staple diets still come first.",
    risks:
      "Canned green beans often contain high levels of added salt, so choose fresh or frozen, or a no-salt-added tin that is drained and rinsed. Never feed beans cooked with garlic, garlic salt, onion, butter or bacon, and skip green bean casserole, which commonly contains onion, creamy sauce and fat. Raw green beans need nuance: like other beans they contain lectins, but at far lower levels than raw kidney beans, and AKC-quoted vets consider fresh raw green beans safe for most dogs in moderation. Cooking reduces lectins and makes beans gentler, so lightly cooked beans are the better choice for sensitive stomachs or regular feeding. Whole long beans can choke small or greedy dogs, so chop them. Ferrets should not eat beans; plant protein and fibre do not suit them.",
    symptoms:
      "Too many beans usually cause gas, stomach rumbling, soft stool or diarrhoea, and occasionally vomiting. Signs after seasoned beans are more concerning: repeated vomiting, belly pain, lethargy or refusal to eat needs a vet, and onion or garlic ingestion should prompt a prompt call to a vet or poison helpline because red-blood-cell damage can develop over the following days, with weakness, pale gums, fast breathing or dark urine. Gagging or difficulty breathing after a whole bean is a choking emergency. A dog that raids raw dried kidney or similar beans, rather than green beans, should also be discussed with a vet promptly.",
    vet_advice:
      "Wash fresh beans, trim the ends and chop them bite-size. Serve raw in small amounts or, preferably for many pets, steam or boil plain until just tender and let them cool. As a practical treat, give a small dog a few chopped pieces and a large dog a small handful, a few times a week, within the 10% treat limit; start with two or three pieces the first time. Cats need only one small soft piece occasionally. Puppies and kittens on solid food can try a tiny cooked piece. Frozen plain beans should be thawed or chopped for small pets. If using beans for weight loss, agree the amount and calorie target with a vet rather than cutting meals by guesswork.",
    alternatives: ["Carrot", "Cucumber", "Broccoli"],
    related_food_slugs: ["carrot", "cucumber", "peas"],
    faqs: [
      {
        question: "Can dogs eat green beans?",
        answer:
          "Yes, plain green beans in moderation are safe for most dogs, raw chopped or lightly cooked. Keep them unsalted and unseasoned, and count them within the daily treat allowance.",
      },
      {
        question: "Can cats eat green beans?",
        answer:
          "A small piece of plain cooked green bean is generally safe for a healthy cat as an occasional taste. Cats do not need vegetables, and salted canned beans or casserole should never be offered.",
      },
      {
        question: "Are raw green beans safe for dogs?",
        answer:
          "Fresh raw green beans are considered safe for most dogs in moderation; their lectin level is far below that of raw kidney beans. Lightly cooking them is gentler, especially for sensitive stomachs.",
      },
      {
        question: "Can dogs eat canned green beans?",
        answer:
          "Only plain no-salt-added beans, drained and rinsed, in small amounts. Regular canned beans are high in salt, and seasoned varieties may contain onion or garlic, so fresh or frozen is better.",
      },
      {
        question: "Do green beans help dogs lose weight?",
        answer:
          "They can help as a low-calorie, high-fibre treat swap that adds bulk. Do not replace a large share of meals with beans without a vet plan, because that can dilute protein and nutrients.",
      },
      {
        question: "How many green beans can a puppy eat?",
        answer:
          "Start with one or two tiny cooked pieces once the puppy eats solid food, then watch the stool. Chop beans small to prevent choking and keep portions occasional, not a meal.",
      },
    ],
  },

  "watermelon": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "moderation",
      bird: "moderation",
      hamster: "moderation",
      guinea_pig: "moderation",
      ferret: "unsafe",
      horse: "moderation",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes, in moderation. Seedless watermelon flesh, with every hard seed and all rind removed and cut into small cubes, is a safe hydrating treat for most dogs and a tiny occasional taste for cats. The seeds and rind are the parts to keep away.",
    benefits:
      "Watermelon is about 92% water and roughly 50 calories per cup, and the AKC lists vitamins A, B6 and C plus potassium in the flesh. A few cubes therefore make a refreshing warm-weather treat that adds fluid without much fat or many calories. It still contains natural sugar, so it is not a free food for diabetic or overweight pets, and it never replaces fresh drinking water. For rabbits, guinea pigs, hamsters, birds, horses and turtles, watermelon is likewise an occasional sweet extra rather than a staple; fruit sugar and water can upset herbivore digestion if portions creep up, and uneaten pieces spoil quickly.",
    risks:
      "Hard black seeds can choke a small dog and, if many are swallowed, may contribute to intestinal blockage. The rind, including the pale layer next to the green skin, is tough and difficult to digest; large pieces can cause vomiting, diarrhoea, stomach pain or obstruction. Too much flesh at once brings a load of water, sugar and fibre that commonly loosens stools. Watermelon juice, sweets, flavoured snacks and sugar-free products are not substitutes: they may add sugar or, in sugar-free items, xylitol, which is highly toxic to dogs. Ferrets should not be given watermelon because fruit sugar and fibre do not suit an obligate carnivore. Diabetic pets should have watermelon only if a vet agrees.",
    symptoms:
      "After too much flesh, expect gas, soft stool, diarrhoea or occasional vomiting within a day. More serious signs after seeds or rind include repeated vomiting, loss of appetite, abdominal pain, lethargy, diarrhoea or difficulty passing stool, which need veterinary attention the same day. Gagging, pawing at the mouth or difficulty breathing suggests choking and is urgent. If a dog eats a sugar-free watermelon product that may contain xylitol, call a vet or poison helpline immediately without waiting for weakness, wobbling, tremors or seizures, because low blood sugar and liver injury can follow.",
    vet_advice:
      "Choose ripe seedless watermelon where possible, cut away all rind, pick out any visible seeds and cube the flesh bite-size. The AKC advises a few bite-sized pieces for most dogs, with all treats under 10% of daily calories: as a cautious guide, one or two small cubes for a small dog and up to about half a cup for a large dog, occasionally rather than daily. Start with two or three cubes the first time and check the stool. Cats need only a small cube occasionally. Puppies and kittens on solid food can have a tiny seedless piece. Frozen seedless cubes are fine once cut small. Horses may have a handful of flesh chunks cut to reduce choke risk, with extra caution for metabolic conditions.",
    alternatives: ["Cantaloupe", "Blueberries", "Apple"],
    related_food_slugs: ["cantaloupe", "blueberries", "strawberries"],
    faqs: [
      {
        question: "Can dogs eat watermelon?",
        answer:
          "Yes, seedless flesh in moderation, with all rind removed and cut into small cubes. A few pieces is enough for most dogs, and treats together should stay under 10% of daily calories.",
      },
      {
        question: "Can cats eat watermelon?",
        answer:
          "A small seedless cube of flesh, rind removed, is generally safe for a healthy cat as an occasional taste. Cats do not need fruit, and diabetic cats should have it only with vet approval.",
      },
      {
        question: "Can dogs eat watermelon seeds?",
        answer:
          "No, remove hard seeds before serving. They can choke a small dog and many swallowed seeds may contribute to blockage, although one or two stray seeds usually pass without trouble.",
      },
      {
        question: "Can dogs eat watermelon rind?",
        answer:
          "No. The rind is tough and hard to digest and can cause vomiting, diarrhoea, stomach pain or obstruction if a large piece is eaten. Serve only the pink or red flesh.",
      },
      {
        question: "How much watermelon can a puppy eat?",
        answer:
          "Once eating solid food, a puppy can try one tiny seedless cube with no rind, occasionally. Watch the stool, because the water and sugar can loosen it, and keep pieces small to prevent choking.",
      },
      {
        question: "My dog ate watermelon rind — what should I do?",
        answer:
          "Remove any remaining rind and watch closely. Call a vet the same day if there is repeated vomiting, belly pain, lethargy, appetite loss or difficulty passing stool, and seek urgent help for choking signs.",
      },
    ],
  },

  "cooked-turkey": {
    species_safety: {
      dog: "moderation",
      cat: "moderation",
      rabbit: "unsafe",
      bird: "unknown",
      hamster: "moderation",
      guinea_pig: "unsafe",
      ferret: "moderation",
      horse: "unsafe",
      turtle: "moderation",
      fish: "unknown",
    },
    short_answer:
      "Yes, in small amounts, but only plain, fully cooked, skinless and boneless turkey meat with no seasoning. Turkey itself is not toxic to dogs or cats; the skin, fat, bones, stuffing, gravy and deli slices are where the danger lies.",
    benefits:
      "Plain turkey is lean protein and a common ingredient in commercial pet foods. The AKC notes it provides protein, riboflavin and phosphorus for dogs. For cats, PetMD describes plain cooked turkey as low in fat, easy to digest and naturally containing taurine, an essential amino acid cats must obtain from animal-based food, plus B vitamins, selenium, zinc and phosphorus. That taurine does not make turkey a complete cat food: cats also need other nutrients in the right balance, which a complete cat food supplies. White breast meat is leanest; dark meat is richer in iron, selenium and zinc but also fattier, so keep dark-meat portions smaller. Hamsters and ferrets may have a tiny piece of plain cooked meat occasionally, and some omnivorous turtles may have a small piece, but species diets differ and herbivores must never be fed turkey.",
    risks:
      "Cooked turkey bones become brittle and splinter, risking mouth injury, choking, gut puncture, blockage, constipation and rectal bleeding; never feed bones, neck or carcass. Skin, fat trimmings, drippings and gravy add a sudden fat load that can cause digestive upset and, in susceptible dogs, pancreatitis. Seasoning is another hazard: onion and garlic, including powders in stuffing, rubs and gravy, damage red blood cells in dogs and cats, and brined birds add salt. Deli turkey, turkey bacon and sausage are processed, salty and may contain preservatives or onion and garlic seasoning, so they are not a safe substitute. Raw or undercooked turkey can carry Salmonella. Individual poultry allergy or sensitivity is also possible, and pets with pancreatitis, kidney disease or a prescription diet need vet approval first.",
    symptoms:
      "After too much plain or fatty turkey, signs may include vomiting, diarrhoea, belly discomfort, lethargy and appetite loss; pancreatitis signs can appear over the following days and need prompt veterinary care, especially with repeated vomiting or a painful belly. Choking, gagging, drooling, repeated retching, black or bloody stool, straining or a swollen belly after bones is urgent. Onion or garlic signs may be delayed for days and include weakness, pale gums, fast breathing, dark urine or collapse, so call a vet or poison helpline as soon as ingestion is known rather than waiting. Itching, ear or skin flare, or repeated digestive upset after turkey may suggest sensitivity and should be discussed with a vet.",
    vet_advice:
      "Cook a separate plain portion by baking, boiling or broiling with no salt, butter, oil or seasoning, remove every trace of skin, fat and bone, check by hand for fragments, let it cool and cut it small. Keep turkey an occasional treat within 10% of daily calories: a few shreds for a small dog, a small handful of pieces for a large dog, and about a thumb-tip-sized bite for a cat. Start with a tiny piece the first time. Puppies and kittens on solid food can try a pea-sized shred. Never induce vomiting after bones or possible poisoning unless a vet instructs it; instead, remove leftovers, keep packaging or recipe details, and call a vet or poison helpline promptly for bones, stuffing, gravy, skin in quantity, or seasoned meat.",
    alternatives: ["Cooked Chicken", "Carrot", "Green Beans"],
    related_food_slugs: ["cooked-chicken", "carrot", "green-beans"],
    faqs: [
      {
        question: "Can dogs eat cooked turkey?",
        answer:
          "Yes, plain, fully cooked, skinless and boneless turkey in small amounts is safe for most dogs. Remove all skin, fat and bones and never serve seasoned meat, stuffing or gravy.",
      },
      {
        question: "Can cats eat cooked turkey?",
        answer:
          "Yes, a thumb-tip-sized bite of plain cooked turkey is a suitable occasional treat for most healthy cats. It contains taurine, but it complements rather than replaces complete cat food.",
      },
      {
        question: "Can dogs or cats eat turkey skin or bones?",
        answer:
          "No. Skin is fatty and often seasoned, raising digestive and pancreatitis risk, and cooked bones splinter and can choke, puncture or block the gut. Keep both out of reach, including in rubbish.",
      },
      {
        question: "Can pets eat deli turkey?",
        answer:
          "No, deli slices, turkey bacon and sausage are salty processed meats and may contain preservatives or onion and garlic seasoning. Cook plain turkey yourself instead of sharing sandwich meat.",
      },
      {
        question: "How much turkey can a puppy or kitten eat?",
        answer:
          "Once eating solid food, offer only a pea-sized shred of plain cooked turkey at first, occasionally. Watch for vomiting or loose stool and keep all treats within the daily allowance.",
      },
      {
        question: "My pet ate turkey bones or stuffing — what should I do?",
        answer:
          "Call a vet or poison helpline promptly, even if your pet looks well, and do not induce vomiting unless instructed. Bones can injure or block the gut, and stuffing often contains onion or garlic.",
      },
    ],
  },
};
