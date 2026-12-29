import type { GuideDictionary } from "./guides";

const en: GuideDictionary = {
  "/poradniki/ile-kosztuje-strona-internetowa": {
    title: "How much does a website cost in Poland?",
    topic: "Websites",
    description: "Compare a one-page site, a bilingual service site and a CRM-connected enquiry form. Separate build costs in PLN from hosting, translation and updates.",
    heading: "How much does a business website cost in Poland?",
    cta: "Get an itemised quote",
    lead: "At notByte, a business website with up to five pages starts at PLN 4,900 excluding VAT. Allow around PLN 7,000 for a bilingual site with translations supplied or PLN 8,900 for a CRM-connected site. These are separate options. Compare two quotes and their renewal costs below.",
    sections: [
      {
        heading: "Which version are you pricing?",
        subtitle: "One page, a service site or a second language",
        paragraphs: [
          "A kitchen studio in Zabrze could start with photos, a service area and a phone number on one page. A larger website could explain each service, show completed projects and let a customer request a site visit.",
          "For a bilingual site, agree who supplies the original text and who approves the Polish and English versions. A Polish enquiry can go to the local team and an English one to an English-speaking adviser. Test both routes and check that each creates just one CRM record.",
        ],
      },
      {
        heading: "What changes the first-year cost?",
        subtitle: "Content, hosting and translation review",
        paragraphs: [
          "Ask for the cost of each distinct layout, the number of projects the supplier will publish and the cost of translation review. List the CRM connection and testing separately from the form itself.",
          "Check renewal prices for hosting, the domain and licences. Ask whether a change to both languages counts as one update or two. Include the annual cost of edits outside the support plan.",
        ],
      },
      {
        heading: "How can you compare quotes?",
        subtitle: "An itemised brief in PLN",
        paragraphs: [
          "Give both suppliers the same example. A basic form sends an email. A connected form also creates a CRM record, assigns an owner and tells someone if the save fails.",
          "Enter both quotes in PLN excluding VAT. Leave unknown amounts blank and use zero only for an item you can do without or a cost included elsewhere.",
        ],
      },
    ],
    comparison: {
      caption: "Three website options",
      columns: ["Option", "Buyer action", "Separate line items"],
      rows: [
        ["One page", "Checks the area and calls", "Copy and photos"],
        ["Service site", "Selects a service and enquires", "Page layouts, form and content entry"],
        ["PL and EN with CRM", "Requests a quote in either language", "Translation, routing and testing"],
      ],
    },
    takeaway: "What should you send when asking for a quote?",
    checklist: [
      "A list of your services and the most important action a customer should be able to take on a phone.",
      "The number of projects and languages, plus a list of the photos and text you already have.",
      "Your current website address and the features you need to keep.",
      "Your update schedule and a request for a breakdown of ongoing costs after launch.",
    ],
    example: "Compare a website on mobile and desktop",
  },
  "/poradniki/automatyzacja-w-malej-firmie": {
    title: "Small business automation. Which task comes first?",
    topic: "Automation",
    description: "Compare emails, invoice checks and recurring reports. Use a short worksheet to see what your own tools can handle and when to bring in an integrator.",
    heading: "Small business automation starts with one repeated task",
    cta: "Discuss a recurring task",
    lead: "Log one week of hands-on work. Compare email, invoices and reporting, then choose a task with a clear result and a safe way to handle mistakes.",
    sections: [
      {
        heading: "Which tasks repeat every week?",
        subtitle: "A short time log for your team",
        paragraphs: [
          "For email, time the order lookup and the reply. For invoices, include matching the purchase order. For reports, count the time spent combining files and fixing totals.",
          "[EXAMPLE] Imagine a team in Poland answering in English and Polish. Keep the two languages separate in your sample. A short Polish message with an order number might need less review than an English request with two attachments. Check both before expanding the trial.",
        ],
      },
      {
        heading: "What can you safely automate?",
        subtitle: "Stable inputs, exceptions and review time",
        paragraphs: [
          "[EXAMPLE] Set waiting time aside. If an invoice takes six minutes and the new check takes two, allow for exceptions. One in five invoices needing five extra minutes brings the average to three minutes per invoice.",
          "Try a duplicate, a missing order and a currency mismatch on a copy of the data. Agree who has access to each system and who can approve a correction.",
        ],
      },
      {
        heading: "When is outside help worth it?",
        subtitle: "A built-in rule or a custom integration",
        paragraphs: [
          "Try an inbox rule for predictable subjects or a shared spreadsheet template for consistent reports. Repeat the time log after a week. If these changes remove the work, keep them.",
          "Consider an integration when people still check the same data across several tools. Compare ongoing review time, fees and setup with what you spend today. Revisit the decision when volumes or exception rates change.",
        ],
      },
    ],
    comparison: {
      caption: "[EXAMPLE] Example time log for one person",
      columns: ["Task", "Cases × minutes", "Weekly time"],
      rows: [
        ["Emails", "40 × 4", "2 h 40 min"],
        ["Invoices", "30 × 6", "3 h"],
        ["Reports", "2 × 45", "1 h 30 min"],
      ],
    },
    takeaway: "How will you assess the trial?",
    checklist: [
      "How much time does it take to prepare, check and correct the report?",
      "Does the system distinguish zero sales from missing data?",
      "Does running the task again create duplicates?",
      "Who can pause delivery and restart it after a correction?",
    ],
    example: "See what happens when you disconnect one shop",
  },
  "/poradniki/proof-of-concept-a-mvp": {
    title: "Proof of concept vs MVP. Which test do you need?",
    topic: "Applications",
    description: "See how a prototype, proof of concept and MVP answer different questions for a booking product. Choose one decision to make before you spend more.",
    heading: "Proof of concept vs MVP for a new product",
    cta: "Choose a product test",
    lead: "A proof of concept (PoC) tests whether the technology works. A minimum viable product (MVP) is the smallest version customers can actually use. To see if people can find their way around the screens, start with a clickable prototype.",
    sections: [
      {
        heading: "What could invalidate your idea?",
        subtitle: "Feasibility, usability or demand",
        paragraphs: [
          "[EXAMPLE] Consider an appointment service. Can people find a time on mobile? Can the calendar prevent two confirmations for the same slot? Will anyone actually book and pay?",
          "Test the uncertainty that could change your next investment. You can try manual confirmation to test demand while the calendar integration remains unresolved.",
        ],
      },
      {
        heading: "Which test answers that question?",
        subtitle: "A booking API test and a live booking",
        paragraphs: [
          "Use a prototype to observe where people get stuck. For a proof of concept, send two simultaneous booking requests to a test calendar. For the MVP, offer one real service and follow a customer through to the visit.",
          "A proof-of-concept script may need rewriting. Before launch, account for permissions, retries, audit history, cancellations and ownership of failed bookings.",
        ],
      },
      {
        heading: "When should you stop?",
        subtitle: "Evidence for a go or no-go decision",
        paragraphs: [
          "Set the decision rule before the test. The calendar should confirm one booking and explain the conflict to the second customer. Two confirmations mean the integration needs more work.",
          "Check how many customers actually attended. If they abandoned the booking, ask where they stopped before commissioning more features.",
        ],
      },
    ],
    comparison: {
      caption: "[EXAMPLE] Example booking decisions",
      columns: ["Test", "Risk and cost of a mistake", "Decision point"],
      rows: [
        ["Prototype", "An unclear screen means redesign work", "A customer finds a slot without help"],
        ["PoC", "Double bookings require refunds", "Only one customer receives confirmation"],
        ["MVP", "Low demand leaves you paying for idle software", "A second independent customer attends a paid visit"],
      ],
    },
    takeaway: "How do you choose the next step?",
    checklist: [
      "Use a mockup if you’re unsure how someone will complete a task.",
      "Plan a PoC with a measurable outcome if a technical mechanism is still unproven.",
      "Choose a group to try an MVP if you want to see how the product fits into everyday work.",
    ],
    example: "See what we built for the tournament organisers",
  },
    "/poradniki/zwrot-z-automatyzacji": {
        title: "How do you calculate automation ROI?",
        topic: "ROI",
        description:
            "Calculate the return on a reporting workflow after 12 and 24 months. See how review time, support fees and a drop in volume affect payback.",
        lead: "[EXAMPLE] A daily report takes 20 minutes to prepare by hand. Someone still needs five minutes to check the automated version. Are those 15 minutes worth the cost of building it?",
        sections: [
            {
                heading: "How much time can the team reuse?",
                paragraphs: [
                    "Time a few ordinary reports and one with missing figures. If a store sends its file late, record the wait separately from the time an analyst spends chasing the file and checking the totals again.",
                    "[EXAMPLE] Suppose the team produces 20 reports a month. If reviews and corrections average five minutes each, that frees up 20 × 15 minutes, or five hours. At €40 per hour, the team can use €200 worth of staff time elsewhere.",
                ],
            },
            {
                heading: "When does the project pay for itself?",
                paragraphs: [
                    "[EXAMPLE] Suppose setup costs €1,440 and licences and support come to €80 per month. That leaves €120 a month in time value after fees. If all five hours replace paid overtime, it takes 12 months to get your money back.",
                ],
            },
            {
                heading: "What is the return after two years?",
                paragraphs: [
                    "Use the same period for benefits and all costs. Subtract setup and running costs from the value of time released, divide by the total cost and multiply by 100%. The calculator uses the same denominator.",
                    "[EXAMPLE] After 12 months you break even. After 24 months the time saved is worth €4,800. Costs total €1,440 + 24 × €80 = €3,360. That leaves €1,440, or a 42.86% return. If no spending falls, cash ROI is −100% even though the team has more time.",
                ],
            },
            {
                heading: "What if volume halves?",
                paragraphs: [
                    "[EXAMPLE] With ten reports a month the time saved is worth €100. After fees only €20 remains. Payback based on that time stretches to 72 months. Cash payback takes just as long only if all the hours saved replace paid work.",
                ],
            },
        ],
        takeaway: "What belongs in the estimate?",
        checklist: [
            "Report volume in an ordinary month and in the quiet season.",
            "Average review time, including corrections and repeat runs.",
            "One-off setup costs and a separate total for monthly charges.",
            "The work the team can take on and a date to measure the result.",
        ],
        example: "Reconnect the missing shop and see when the report can go out",
    },
    "/poradniki/ocena-agenta-ai": {
        title: "How do you evaluate an AI support agent?",
        topic: "AI",
        description:
            "Test an AI agent on 20 customer questions. Check when a person should take over, how much editing the drafts need and what should stop a pilot.",
        lead: "[EXAMPLE] A customer wants to know where their parcel is. Two order numbers look alike and the message is missing a digit. When should the AI draft a reply, and when should a support specialist step in?",
        sections: [
            {
                heading: "Write down the right decision first",
                paragraphs: [
                    "[EXAMPLE] Try three versions of one conversation. In the first, a signed-in customer selects their own order. The draft can include the last confirmed tracking update. In the second, the customer gives an incomplete order number. Expect a request for clarification that discloses no delivery details.",
                    "[EXAMPLE] In the third, the number belongs to another account. The order lookup tool should deny access even if the agent tries to retrieve the record. Check that the support team receives the enquiry for review.",
                ],
            },
            {
                heading: "Keep some questions out of development",
                paragraphs: [
                    "Use fictional records and keep related versions of a conversation together. Save fresh examples for the next round. Time how long it takes to check and edit a draft, then compare that with writing a reply from scratch.",
                ],
            },
            {
                heading: "What does 18 out of 20 tell you?",
                paragraphs: [
                    "[EXAMPLE] Suppose the agent handles 14 of 15 routine enquiries correctly and escalates four of the five cases that need a person. Overall accuracy is 18 out of 20, or 90%. The agent caught only 80% of the cases that required a handover.",
                    "Read both mistakes. An unnecessary escalation costs staff time. Revealing another customer’s order should stop the pilot. After a fix, keep the failed example as a regression test and try a fresh enquiry with a similar ambiguity.",
                ],
            },
        ],
        takeaway: "Is the agent ready for a pilot?",
        checklist: [
            "The draft contains only tracking details available to the signed-in customer.",
            "A missing digit leads to a clarification request without guessing the order.",
            "The lookup tool refuses access to an order on a different account.",
            "Reviewers have scored wrong answers and missed handovers separately.",
        ],
        example: "Add the missing order number and see how the reply changes",
    },
    "/poradniki/synchronizacja-erp-crm": {
        title: "How do you sync an online shop, ERP and CRM?",
        topic: "ERP / CRM",
        description:
            "Decide which system owns each address, resolve duplicate CRM records and resume an order import without creating a second shipping document.",
        lead: "[EXAMPLE] A customer updates their CRM address after an order ships. Their next delivery should go to the new address. The team still needs to know where the first parcel went.",
        sections: [
            {
                heading: "Which address should each system hold?",
                paragraphs: [
                    "[EXAMPLE] For every field, record where it comes from, who may change it and when updates should stop. In this example the shop issues the order number, the CRM keeps the current customer address and the ERP records the address used at dispatch.",
                    "[EXAMPLE] A CRM update changes the suggested address at the next checkout. The original delivery note stays intact. If the parcel is still in the warehouse, a member of staff confirms whether there is time to replace the label.",
                ],
            },
            {
                heading: "What happens when two accounts match?",
                paragraphs: [
                    "Map the shop’s customer ID to a company record in the CRM and a customer account in the ERP. If two CRM records share a tax ID, pause the match. Show both records and their order history to a sales specialist. Save the choice so the next import can reuse it.",
                ],
            },
            {
                heading: "How do you resume an interrupted import?",
                paragraphs: [
                    "[EXAMPLE] Suppose the ERP saves a shipping document but the shop misses the confirmation. Before retrying, look up the document using the shop ID and order number. If it exists, send the missing confirmation.",
                    "Now deliver two address updates in reverse order. Compare the version numbers assigned by the CRM. The older message should leave the latest address intact. Finally, match the shop’s order numbers against the documents in the ERP.",
                ],
            },
        ],
        takeaway: "How can you check the integration?",
        checklist: [
            "The first shipment retains its original address and the next checkout uses the updated one.",
            "An ambiguous CRM match reaches the right sales specialist.",
            "Retrying after a missing confirmation produces just one shipping document.",
            "After delayed updates arrive, the address matches the latest CRM version.",
        ],
        example: "Choose the right company from two matching CRM records",
    },
    "/poradniki/api-czy-robot": {
        title: "API or browser automation for invoices?",
        topic: "API",
        description:
            "Compare API access, CSV exports and browser automation for invoices. Test an interrupted download and check totals before the ERP records an entry.",
        lead: "[EXAMPLE] Every week someone downloads invoices from a supplier portal and enters them into the ERP. Before recording a sequence of clicks, find out how soon the accounts team needs each invoice and what happens if an import stops halfway through.",
        sections: [
            {
                heading: "When is a CSV export enough?",
                paragraphs: [
                    "If the accounts team reconciles deliveries weekly, download a sample export for a closed period. Look for the supplier, invoice number, currency and credit notes. Compare totals for each currency against the portal.",
                    "If you cannot link a credit note to its original invoice, ask for a more complete export. Count how many items someone would otherwise need to match by hand.",
                ],
            },
            {
                heading: "When does an API make sense?",
                paragraphs: [
                    "If invoices need to arrive hourly, check whether the supplier’s API provides stable IDs and a way to retrieve documents changed since the last run. Stop after the first page of results. Resume and check for missing invoices, including adjustments to earlier periods.",
                ],
            },
            {
                heading: "When should you consider a browser robot?",
                paragraphs: [
                    "If the supplier offers no usable export or API, ask whether they permit automated access to the portal. Let a test session expire halfway through a batch. The robot should stop and tell the operator which invoice it last saved.",
                    "Compare all available methods using the same sample. Take an invoice with no discounts or advance payments and change the amount due. Accounts should see the discrepancy before the system creates an ERP entry.",
                ],
            },
        ],
        takeaway: "What should inform the decision?",
        checklist: [
            "The longest acceptable delay between an invoice being issued and imported.",
            "A credit note with a reference to the original invoice.",
            "A count of missing and duplicate records after a restart.",
            "The name of the person who will resume imports if the portal changes.",
        ],
        example: "Correct an invoice total and see what goes into the register",
    },
  "/poradniki/koszt-obslugi-faktury": {
    title: "How much does it cost to process one invoice?",
    topic: "Invoice processing",
    description: "Work out cost per invoice for a batch of 300. Include OCR fees, checks and missing orders, then see when the first year of automation pays for itself.",
    lead: "[EXAMPLE] In this example, manual processing takes PLN 10.67 of staff time per invoice. With automation the ongoing cost is PLN 6, including software. How much ends up in the bank depends on which hours you can stop paying for.",
    cta: "Discuss your invoice workflow",
    sections: [
      {
        heading: "What should you count?",
        paragraphs: [
          "Use a full month of invoices. Count each invoice once, even if it arrived both by email and through a portal. Include time spent checking the second copy. If your scanning provider charges by page, count the pages it actually processed.",
          "Time the work from receipt to approval. Include entering details, matching orders, chasing missing references and signing off. Record time spent waiting for purchasing separately. It delays payment but does not occupy a member of staff for the whole interval."
        ]
      },
      {
        heading: "How much work is left on 300 invoices?",
        paragraphs: [
          "[EXAMPLE] At eight minutes per invoice and PLN 80 an hour, the team spends 40 hours a month, worth PLN 3,200. Now assume every invoice needs a 2.5-minute check. On 60 of them the purchase order is missing or the amounts differ. Each takes five more minutes to resolve.",
          "[EXAMPLE] The regular checks take 12.5 hours, exceptions add five and oversight adds two. That makes PLN 1,560 in staff time. Add a PLN 180 subscription and PLN 0.20 per invoice on average. The total is PLN 1,800, or PLN 6 per invoice before setup."
        ]
      },
      {
        heading: "Does the saving cover setup?",
        paragraphs: [
          "[EXAMPLE] Suppose half the 20.5 hours released replace paid overtime. Payroll drops by PLN 820. After PLN 240 of monthly fees, that leaves PLN 580 a month. A PLN 5,000 setup leaves a positive cash balance of PLN 1,960 in year one. All figures exclude VAT.",
          "[EXAMPLE] With 240 invoices and an exception rate of 30% instead of 20%, year one ends PLN 1,016 down. If payroll stays flat in the first scenario, you spend PLN 7,880 in year one and free up time for work such as reconciling payments."
        ]
      }
    ],
    comparison: {
      caption: "[EXAMPLE] Two months with the same setup cost",
      columns: [
        "Sample month",
        "300 invoices",
        "240 invoices"
      ],
      rows: [
        [
          "Extra checks",
          "60 (20%)",
          "72 (30%)"
        ],
        [
          "Hours released",
          "20.5 h",
          "14 h"
        ],
        [
          "Running costs",
          "PLN 240",
          "PLN 228"
        ],
        [
          "Year-one cash balance",
          "+PLN 1,960",
          "−PLN 1,016"
        ]
      ]
    },
    takeaway: "What to ask finance for",
    checklist: [
      "Invoice, page and duplicate counts for one month.",
      "The percentage of exceptions and how long each takes.",
      "Monthly fees, included pages and the price of extra pages.",
      "Overtime or contractor costs the business could actually remove."
    ],
    example: "Try a duplicate invoice and one without a purchase order number"
  },
  "/poradniki/kontrola-kodu-ai": {
    title: "How to review AI-generated code before launch",
    topic: "Accepting software",
    description: "Ask your software supplier for evidence that a fix works. Use two invoices to check a currency mismatch, review time and the cost of corrections.",
    lead: "[EXAMPLE] Ask the developer to show you one action the software should refuse. An order for PLN 820 and an invoice for EUR 820 have the same number on the screen. A check that ignores the currency could send the wrong invoice for approval.",
    sections: [
      {
        heading: "What should the software do?",
        paragraphs: [
          "[EXAMPLE] Write down the decision with the person who makes it today. In this example the order reference, amount and currency must match before the document goes for approval. Finance investigates mismatches. Recording an invoice and paying it are separate actions."
        ]
      },
      {
        heading: "What should the developer show you?",
        paragraphs: [
          "[EXAMPLE] Use sample records. Start with the earlier version letting EUR 820 through. Try the same data after the fix. The invoice should stop with a clear reason. Try PLN 820 as well, so you know the new rule doesn’t block every invoice.",
          "A developer should review the changed files and the test assumptions. If AI drafted both the change and its tests, check the expected outcome against the rule finance gave you."
        ]
      },
      {
        heading: "Did AI reduce the cost of the change?",
        paragraphs: [
          "Compare similar tasks from request to acceptance. Count time spent reviewing, correcting and handling problems after launch as well as writing code. For a fixed quote, check what happens if the team finds a mistake after sign-off."
        ]
      }
    ],
    takeaway: "What should you keep?",
    checklist: [
      "The failing example and the corrected decision on the same input.",
      "A matching document that still reaches approval.",
      "The reviewer’s name and the test results.",
      "A way to undo the change and a contact if you need help."
    ],
    example: "See how we check changes with your team"
  },
  "/poradniki/harness-testowy": {
    title: "Regression testing. Will an update duplicate orders?",
    topic: "Regression testing",
    description: "Find out what a test harness checks, how to spot duplicate orders and which evidence to ask your supplier for before releasing a software update.",
    lead: "[EXAMPLE] A customer clicks Place order twice. The screen shows one confirmation. How many picking requests did the warehouse get? A regression test checks that familiar tasks still work after an update, before anyone packs a second parcel.",
    sections: [
      {
        heading: "Which cases are worth repeating?",
        paragraphs: [
          "Start with mistakes that cost the most to put right. Ask support for the last duplicate shipment, incorrect invoice or missing refund. Agree on the records each system should hold after a successful transaction."
        ]
      },
      {
        heading: "What is a test harness?",
        paragraphs: [
          "A test harness is a set of tools for repeating a controlled check. It sets up a fictional order, runs the application and records what it would send to the warehouse. It restores the starting point before each run.",
          "Compare a single click with a double click. Both should produce one picking request. Now place two separate orders for the same product. The warehouse should get both."
        ]
      },
      {
        heading: "What should you ask before release?",
        paragraphs: [
          "A stand-in warehouse can show what the app tried to send. Ask for a second check in the warehouse provider’s test environment. If the acknowledgement never arrives, a retry may call the service twice. There should still be one picking request.",
          "Record the time for a manual check, how often you release changes and what it costs to maintain the test. For a one-off release a manual check may cost less. For frequent updates compare the yearly totals."
        ]
      }
    ],
    takeaway: "What should the report show?",
    checklist: [
      "One picking request after a double click.",
      "Two requests after two independent purchases.",
      "Matching order references after a lost acknowledgement and retry.",
      "The warehouse test result and the person who will act on failures."
    ],
    example: "How we check a fix with you"
  },
};

export default en;
