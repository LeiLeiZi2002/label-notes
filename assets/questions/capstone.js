window.LabelNotesBanks ||= {};
window.LabelNotesBanks["capstone"] = {
  "version": "20261210-4",
  "blocks": [
    {
      "id": "cap-bakery",
      "title": "Bakery shelf",
      "set": "chapter-check",
      "questionIds": [
        "cap-01",
        "cap-02",
        "cap-03"
      ],
      "product": {
        "name": "Pepperidge Farm Farmhouse Butter Hamburger Buns · 8 buns, 18 oz",
        "image": "assets/products/ch06/farmhouse-butter-buns.jpg",
        "ingredientsText": "Enriched wheat flour (flour, niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid), water, sugar, yeast, wheat gluten. Contains 2% or less of: butter, salt, calcium propionate and sorbic acid to extend freshness, corn flour, DATEM, monoglycerides, natural flavor, sodium stearoyl lactylate, malted barley flour, annatto and turmeric extracts for color, nonfat milk, sesame seeds.",
        "sourceUrl": "https://www.heb.com/product-detail/pepperidge-farm-farmhouse-butter-hamburger-buns/4040007",
        "sourceLabel": "H-E-B · 18 oz product and ingredients",
        "packageFront": true,
        "showTranscript": true
      },
      "stationTitle": "Bakery"
    },
    {
      "id": "cap-drink-mix",
      "title": "Drink mix aisle",
      "set": "chapter-check",
      "questionIds": [
        "cap-04",
        "cap-05",
        "cap-06"
      ],
      "product": {
        "name": "Kool-Aid Singles Sugar-Sweetened Tropical Punch · 0.55 oz packet",
        "image": "assets/products/ch06/koolaid-singles-tropical.jpg",
        "ingredientsText": "Sugar, fructose, citric acid, contains less than 2% of ascorbic acid (vitamin C), natural and artificial flavor, acesulfame potassium and sucralose (sweeteners), calcium phosphate, artificial color, Red 40, Blue 1, BHA (preserves freshness).",
        "sourceUrl": "https://www.kraftheinz.com/koolaid/products/00043000003688-singles-sugar-sweetened-tropical-punch-powdered-soft-drink",
        "sourceLabel": "Kraft Heinz · 0.55 oz product and ingredients",
        "packageFront": true,
        "showTranscript": true
      },
      "stationTitle": "Drink mix"
    },
    {
      "id": "cap-iced-tea",
      "title": "Iced tea cooler",
      "set": "chapter-check",
      "questionIds": [
        "cap-07",
        "cap-08",
        "cap-09"
      ],
      "product": {
        "name": "Peace Tea Razzleberry · 16 fl oz",
        "image": "assets/products/ch06/peace-tea-razzleberry-16oz.jpg",
        "ingredientsText": "Tea (water, tea powder), high fructose corn syrup, citric acid. Contains less than 2% of: natural flavors, phosphoric acid, potassium citrate, acesulfame potassium, sucralose, sodium citrate, sodium hexametaphosphate and sodium benzoate and potassium sorbate and calcium disodium EDTA (to protect taste).",
        "sourceUrl": "https://www.coca-cola.com/us/en/brands/peace-tea",
        "sourceLabel": "Coca-Cola · Razzleberry 16 fl oz ingredients",
        "packageFront": true,
        "showTranscript": true,
        "imageAlt": "Peace Tea Razzleberry can with a 16 oz size marker"
      },
      "stationTitle": "Iced tea"
    }
  ],
  "questions": [
    {
      "id": "cap-01",
      "objective": "T1",
      "stem": "Select the emulsifiers on this bun label.",
      "points": 1,
      "cognitiveLevel": "apply",
      "review": {
        "href": "texture.html#evidence-datem-ssl",
        "label": "Read: Dough emulsifiers",
        "quote": "DATEM helps dough hold gas as it rises. Sodium stearoyl lactylate helps keep the crumb soft."
      },
      "references": [
        {
          "href": "texture.html#evidence-mono-diglycerides",
          "label": "Read: Mono- and diglycerides",
          "quote": "Mono- and diglycerides help keep peanut oil mixed into the peanut butter."
        }
      ],
      "type": "label-select",
      "allOrNothing": true,
      "tokens": [
        {
          "id": "answer-1",
          "text": "Calcium propionate",
          "correct": false,
          "reviewHref": "preservatives.html#evidence-propionate",
          "feedback": "Calcium propionate helps extend freshness by slowing mold growth.",
          "suffix": ""
        },
        {
          "id": "answer-2",
          "text": "Sorbic acid",
          "correct": false,
          "reviewHref": "preservatives.html#evidence-propionate",
          "feedback": "It helps limit microbial spoilage in the buns.",
          "suffix": ""
        },
        {
          "id": "answer-3",
          "text": "DATEM",
          "correct": true,
          "feedback": "It helps strengthen the dough so it can hold gas as it rises.",
          "suffix": ""
        },
        {
          "id": "answer-4",
          "text": "Monoglycerides",
          "correct": true,
          "feedback": "They help the crumb stay soft.",
          "suffix": ""
        },
        {
          "id": "answer-5",
          "text": "Sodium stearoyl lactylate",
          "correct": true,
          "feedback": "It helps strengthen dough and keep the crumb soft.",
          "suffix": ""
        },
        {
          "id": "answer-6",
          "text": "Annatto and turmeric extracts",
          "correct": false,
          "feedback": "The list identifies these extracts as added color.",
          "suffix": ""
        }
      ],
      "explanation": "DATEM, monoglycerides, and sodium stearoyl lactylate are the emulsifiers on this list. They help with dough or crumb texture."
    },
    {
      "id": "cap-02",
      "objective": "P3",
      "stem": "A test batch has a firm crumb and develops mold sooner than expected. What would changing the ingredients marked “to extend freshness” most directly address?",
      "points": 1,
      "cognitiveLevel": "analyze",
      "review": {
        "href": "preservatives.html#evidence-propionate",
        "label": "Read: Calcium propionate",
        "quote": "A soft tortilla needs to stay usable while it is transported, sold and stored. Calcium propionate is an antimicrobial preservative used in baked goods to help slow microbial spoilage, including mold. On this package it shares the phrase “to maintain freshness” with sorbic acid."
      },
      "references": [
        {
          "href": "texture.html#evidence-datem-ssl",
          "label": "Read: Dough emulsifiers",
          "quote": "DATEM helps dough hold gas as it rises. Sodium stearoyl lactylate helps keep the crumb soft."
        }
      ],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "The firm crumb, through changes in dough structure.",
          "correct": false,
          "feedback": "The cited phrase points to preservatives. The dough emulsifiers are listed separately."
        },
        {
          "id": "answer-2",
          "text": "Both problems, through slower oxidation of fats.",
          "correct": false,
          "feedback": "Oxidation is a different kind of quality change. The named preservatives act against microbes."
        },
        {
          "id": "answer-3",
          "text": "The early mold growth, through microbial control.",
          "correct": true,
          "feedback": "Calcium propionate and sorbic acid help curb mold growth."
        },
        {
          "id": "answer-4",
          "text": "Both problems, through better moisture retention.",
          "correct": false,
          "feedback": "The named preservatives limit microbial growth. The label gives no basis for a moisture-retention role."
        }
      ],
      "explanation": "The list pairs calcium propionate with sorbic acid “to extend freshness.” These ingredients help slow microbes such as molds. Dough emulsifiers help with the separate texture problem."
    },
    {
      "id": "cap-03",
      "objective": "C4",
      "stem": "The bag says “Made with Real Butter.” What can the ingredient list tell you about the buns’ golden color?",
      "points": 1,
      "cognitiveLevel": "evaluate",
      "review": {
        "href": "colors.html#evidence-annatto",
        "label": "Read: Annatto",
        "quote": "What it does · An orange-yellow extract from achiote seeds that gives cheddar cheese, crackers, and butter-flavored snacks a consistent golden shade."
      },
      "references": [
        {
          "href": "colors.html#evidence-turmeric",
          "label": "Read: Turmeric",
          "quote": "What it does · A bright yellow pigment extracted from turmeric root, commonly paired with paprika and annatto to replace Yellow 5 and Yellow 6 in cheese sauces and snacks."
        }
      ],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "The list shows butter contributes the most color because it is listed before the extracts.",
          "correct": false,
          "feedback": "Ingredient order cannot tell you how much color each ingredient contributes."
        },
        {
          "id": "answer-2",
          "text": "The list shows equal color contributions from the two extracts because they are named together.",
          "correct": false,
          "feedback": "Listing the extracts together identifies their purpose, without saying how much color comes from each."
        },
        {
          "id": "answer-3",
          "text": "The list names extracts added for color and leaves each ingredient’s contribution unknown.",
          "correct": true,
          "feedback": "The wording “for color” identifies a purpose. It does not measure the color contribution."
        },
        {
          "id": "answer-4",
          "text": "The list uses plant extract names as another way to declare certified dyes such as Yellow 5.",
          "correct": false,
          "feedback": "Annatto and turmeric are distinct color ingredients. Yellow 5 is not listed on this package."
        }
      ],
      "explanation": "The list includes butter and names annatto and turmeric extracts for color. It gives no breakdown of how much color comes from either extract, butter, or baking."
    },
    {
      "id": "cap-04",
      "objective": "A1",
      "stem": "Which synthetic antioxidant does the drink mix list for freshness?",
      "points": 1,
      "cognitiveLevel": "apply",
      "review": {
        "href": "antioxidants.html#evidence-bha",
        "label": "Read: BHA",
        "quote": "Butylated hydroxyanisole, usually shortened to BHA, slows oxidation in fats. It is used in foods such as cured meats and some dry foods to help prevent off-flavors during storage."
      },
      "references": [],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "Ascorbic acid",
          "correct": false,
          "feedback": "This label identifies it as vitamin C. The freshness wording appears elsewhere."
        },
        {
          "id": "answer-2",
          "text": "BHA",
          "correct": true,
          "feedback": "The freshness statement is attached to BHA."
        },
        {
          "id": "answer-3",
          "text": "Acesulfame potassium",
          "correct": false,
          "feedback": "The list identifies it as a sweetener."
        },
        {
          "id": "answer-4",
          "text": "Citric acid",
          "correct": false,
          "feedback": "Citric acid adds tartness. The freshness statement is beside a different ingredient."
        }
      ],
      "explanation": "The list ends with “BHA (preserves freshness).” BHA helps slow oxidation."
    },
    {
      "id": "cap-05",
      "objective": "F2",
      "stem": "What can you infer about how the sweetener blend works from the ingredient list alone?",
      "points": 1,
      "cognitiveLevel": "analyze",
      "review": {
        "href": "sweeteners-flavors.html#evidence-ace-k",
        "label": "Read: Sweetener blends",
        "quote": "A heat-stable, zero-calorie sweetener that can taste slightly bitter on its own, so makers often blend it with aspartame or sucralose to smooth the aftertaste."
      },
      "references": [],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "The blend was chosen to balance aftertaste, and the list shows which ingredients do that.",
          "correct": false,
          "feedback": "Blending can affect aftertaste, but the list does not say this was the reason."
        },
        {
          "id": "answer-2",
          "text": "The blend can add sweetness, but the list does not explain why it was chosen.",
          "correct": true,
          "feedback": "The sweetener entry establishes a function. The recipe decision would require more evidence."
        },
        {
          "id": "answer-3",
          "text": "The blend was chosen to cut sugar, and the order shows how much sugar it replaced.",
          "correct": false,
          "feedback": "Ingredient order does not show how much sugar the blend may have replaced."
        },
        {
          "id": "answer-4",
          "text": "The blend keeps the powder fresh, and the wording beside it identifies that role.",
          "correct": false,
          "feedback": "The list calls the blend “sweeteners.” A separate entry carries the freshness statement."
        }
      ],
      "explanation": "The list identifies acesulfame potassium and sucralose as sweeteners. They can add sweetness in small amounts. The list does not explain why Kraft Heinz chose this blend."
    },
    {
      "id": "cap-06",
      "objective": "F4",
      "stem": "Kraft Heinz calls this mix “Sugar-Sweetened.” Which reading fits its ingredient list?",
      "points": 1,
      "cognitiveLevel": "evaluate",
      "review": {
        "href": "sweeteners-flavors.html#evidence-sugar-claim",
        "label": "Read: Sugar wording and sweeteners",
        "quote": "“Zero Sugar” describes sugars, not whether the product uses sweeteners. Check the ingredient list for names such as aspartame, sucralose, or stevia extract."
      },
      "references": [],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "It uses sugar and gets most of its sweet taste from sugar because sugar appears first.",
          "correct": false,
          "feedback": "Ingredient order is based on weight. It does not tell you how much each ingredient contributes to perceived sweetness."
        },
        {
          "id": "answer-2",
          "text": "It uses sugar and fructose as its only sweeteners.",
          "correct": false,
          "feedback": "The list includes other sweeteners lower down."
        },
        {
          "id": "answer-3",
          "text": "The product name lists every sweetener used in the mix.",
          "correct": false,
          "feedback": "The ingredient list is where the additional sweeteners are named."
        },
        {
          "id": "answer-4",
          "text": "It uses sugar and other sweeteners listed farther down.",
          "correct": true,
          "feedback": "The full list shows added sugars and separately names high-intensity sweeteners."
        }
      ],
      "explanation": "Sugar and fructose appear first. Farther down, the list also names acesulfame potassium and sucralose as sweeteners. The product name describes the use of sugar, without saying what else sweetens the mix."
    },
    {
      "id": "cap-07",
      "objective": "P1",
      "stem": "Select the antimicrobial preservatives listed for this iced tea.",
      "points": 1,
      "cognitiveLevel": "apply",
      "review": {
        "href": "preservatives.html#evidence-benzoate",
        "label": "Read: Sodium benzoate",
        "quote": "Sprite lists sodium benzoate with the explanation “to protect taste.” Its preservative role is to inhibit microorganisms that could spoil the drink. Benzoates are particularly useful against yeasts in acidic foods."
      },
      "references": [
        {
          "href": "preservatives.html#evidence-sorbate",
          "label": "Read: Potassium sorbate",
          "quote": "Potassium sorbate dissolves readily in water, which helps it spread through a recipe. It is used in foods such as fruit products, sauces and other foods where molds and yeasts need to be controlled. Its effectiveness also depends on conditions in the food, including acidity."
        }
      ],
      "type": "label-select",
      "allOrNothing": true,
      "tokens": [
        {
          "id": "answer-1",
          "text": "Phosphoric acid",
          "correct": false,
          "feedback": "Phosphoric acid adds acidity, while benzoate and sorbate help slow microbes.",
          "suffix": ""
        },
        {
          "id": "answer-2",
          "text": "Acesulfame potassium",
          "correct": false,
          "feedback": "It contributes sweetness.",
          "suffix": ""
        },
        {
          "id": "answer-3",
          "text": "Sucralose",
          "correct": false,
          "feedback": "It contributes sweetness.",
          "suffix": ""
        },
        {
          "id": "answer-4",
          "text": "Sodium benzoate",
          "correct": true,
          "feedback": "It helps slow the growth of spoilage microbes in acidic drinks.",
          "suffix": ""
        },
        {
          "id": "answer-5",
          "text": "Potassium sorbate",
          "correct": true,
          "reviewHref": "preservatives.html#evidence-sorbate",
          "feedback": "It helps limit yeasts and other spoilage microbes.",
          "suffix": ""
        },
        {
          "id": "answer-6",
          "text": "Calcium disodium EDTA",
          "correct": false,
          "reviewHref": "antioxidants.html#evidence-edta",
          "feedback": "EDTA binds metals that speed up oxidation, while benzoate and sorbate slow microbial growth.",
          "suffix": ""
        }
      ],
      "explanation": "Sodium benzoate and potassium sorbate help protect taste by slowing microbial growth. Calcium disodium EDTA appears in the same part of the list and protects taste through a different process."
    },
    {
      "id": "cap-08",
      "objective": "A3",
      "stem": "This label includes calcium disodium EDTA in the group marked “to protect taste.” How does it help?",
      "points": 1,
      "cognitiveLevel": "analyze",
      "review": {
        "href": "antioxidants.html#evidence-edta",
        "label": "Read: Calcium disodium EDTA",
        "quote": "Tiny amounts of metals such as iron and copper can speed up oxidation. Calcium disodium EDTA binds these metals, making them less able to drive those reactions."
      },
      "references": [],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "It protects taste mainly by slowing the growth of spoilage microbes.",
          "correct": false,
          "feedback": "Benzoate and sorbate slow the growth of spoilage microbes. EDTA binds metals that speed up oxidation."
        },
        {
          "id": "answer-2",
          "text": "It protects taste by making the tea more acidic.",
          "correct": false,
          "feedback": "Acids such as citric acid change acidity. EDTA’s role here is to bind metals."
        },
        {
          "id": "answer-3",
          "text": "It reacts directly with oxygen in the tea to limit flavor changes.",
          "correct": false,
          "feedback": "It limits the effect of metals that speed up oxidation."
        },
        {
          "id": "answer-4",
          "text": "It binds trace metals that can speed up oxidation.",
          "correct": true,
          "feedback": "Binding the metals makes them less available to promote oxidation."
        }
      ],
      "explanation": "In this tea, EDTA can bind trace metals such as iron or copper that speed up oxidation. Sodium benzoate and potassium sorbate help preserve the tea by slowing microbial growth instead."
    },
    {
      "id": "cap-09",
      "objective": "F4",
      "stem": "A shopper sees “natural flavors” in the Peace Tea ingredient list. What can they reasonably conclude?",
      "points": 1,
      "cognitiveLevel": "evaluate",
      "review": {
        "href": "sweeteners-flavors.html#evidence-flavorings",
        "label": "Read: What “natural flavors” tells you",
        "quote": "Aroma blends that restore or standardize taste lost during processing and storage."
      },
      "references": [],
      "type": "single",
      "options": [
        {
          "id": "answer-1",
          "text": "The wording tells you that raspberries are the sole source of the flavorings.",
          "correct": false,
          "feedback": "The ingredient list says “natural flavors” without naming the source of each flavoring."
        },
        {
          "id": "answer-2",
          "text": "The wording applies to the flavorings. The other ingredients have their own entries.",
          "correct": true,
          "feedback": "The phrase describes the flavorings only. Look at the individual ingredient names for the rest."
        },
        {
          "id": "answer-3",
          "text": "The wording tells you that the ingredients used to protect taste are natural, too.",
          "correct": false,
          "feedback": "Taste-protection ingredients are listed separately. The flavor wording does not describe their origin."
        },
        {
          "id": "answer-4",
          "text": "The wording tells you the tea is sweetened only with naturally derived sugars.",
          "correct": false,
          "feedback": "The same list names sucralose and acesulfame potassium separately from “natural flavors.”"
        }
      ],
      "explanation": "Here, “natural flavors” describes the flavorings. The same list separately names sweeteners such as sucralose and acesulfame potassium. It does not identify the exact source of every flavoring or describe the origins of the whole recipe."
    }
  ]
};
