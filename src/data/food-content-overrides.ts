// Deep-content overrides for /foods pages (user order 30 Dec 2026: food pages
// were thin — ~106 words and 2 FAQs — deepen 5/day with real, verified content).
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
};
