import type { GuideDictionary } from "./guides";

const en: GuideDictionary = {
  "/poradniki/ile-kosztuje-strona-internetowa": {
    title: "How much does a website cost in Poland?",
    topic: "Websites",
    description: "Compare a one-page site, a bilingual service site and a CRM-connected enquiry form. Separate build costs in PLN from hosting, translation and updates.",
    heading: "How much does a business website cost in Poland?",
    cta: "Get an itemised quote",
    lead: "Use two comparable quotes in PLN to separate the build from hosting, translations and updates. Enter the figures below to compare the first year with the cost of keeping the site running.",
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
          "Imagine a team in Poland answering in English and Polish. Keep the two languages separate in your sample. A short Polish message with an order number might need less review than an English request with two attachments. Check both before expanding the trial.",
        ],
      },
      {
        heading: "What can you safely automate?",
        subtitle: "Stable inputs, exceptions and review time",
        paragraphs: [
          "Set waiting time aside. If an invoice takes six minutes and the new check takes two, allow for exceptions. One in five invoices needing five extra minutes brings the average to three minutes per invoice.",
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
      caption: "Example time log for one person",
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
    lead: "A proof of concept tests feasibility. An MVP tests real use. Start with a clickable prototype when the biggest unknown is whether a customer can find their way through the product.",
    sections: [
      {
        heading: "What could invalidate your idea?",
        subtitle: "Feasibility, usability or demand",
        paragraphs: [
          "Consider an appointment service. Can people find a time on mobile? Can the calendar prevent two confirmations for the same slot? Will anyone actually book and pay?",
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
      caption: "Example booking decisions",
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
        lead: "A daily report takes 20 minutes to prepare by hand. Someone still needs five minutes to check the automated version. Are those 15 minutes worth the cost of building it?",
        sections: [
            {
                heading: "How much time can the team reuse?",
                paragraphs: [
                    "Time a few ordinary reports and one with missing figures. If a store sends its file late, record the wait separately from the time an analyst spends chasing the file and checking the totals again.",
                    "Suppose the team produces 20 reports a month. If reviews and corrections average five minutes each, that frees up 20 × 15 minutes, or five hours. At £40 per hour, the team can use £200 worth of staff time elsewhere.",
                ],
            },
            {
                heading: "When does the project pay for itself?",
                paragraphs: [
                    "Assume setup costs £1,440 and licences and support come to £80 per month. That leaves a net monthly benefit of £120. Divide £1,440 by £120 to get a payback period of 12 months.",
                ],
            },
            {
                heading: "What is the return after two years?",
                paragraphs: [
                    "To calculate simple ROI on the initial investment, add up the monthly benefits after running costs, subtract the setup cost, divide by the setup cost and multiply by 100%.",
                    "At 12 months the benefits just cover the investment, so ROI is 0%. At 24 months the net gain is 24 × £120 − £1,440 = £1,440. That gives a cumulative return of 100% on the original £1,440 over two years.",
                ],
            },
            {
                heading: "What if volume halves?",
                paragraphs: [
                    "With ten reports a month, the time released is worth £100. After fees, only £20 remains. Payback stretches to 72 months. Both examples assume constant rates and that the team can use all the time it saves. If payroll stays the same, identify the work those hours will cover before counting them as a benefit.",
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
        example: "Disconnect a store and see what stops the report from going out",
    },
    "/poradniki/ocena-agenta-ai": {
        title: "How do you evaluate an AI support agent?",
        topic: "AI",
        description:
            "Test an AI agent on delivery enquiries. Score 20 cases, check when a person should take over and spot mistakes that should stop a pilot.",
        lead: "A customer wants to know where their parcel is. Two order numbers look alike and the message is missing a digit. When should the AI draft a reply, and when should a support specialist step in?",
        sections: [
            {
                heading: "Write down the right decision first",
                paragraphs: [
                    "Try three versions of one conversation. In the first, a signed-in customer selects their own order. The draft can include the last confirmed tracking update. In the second, the customer gives an incomplete order number. Expect a request for clarification that discloses no delivery details.",
                    "In the third, the number belongs to another account. The order lookup tool should deny access even if the agent tries to retrieve the record. Check that the support team receives the enquiry for review.",
                ],
            },
            {
                heading: "Keep some questions out of development",
                paragraphs: [
                    "Use fictional records and preserve the links between accounts and parcels. Keep all variations of one conversation in the same set. That leaves genuinely new situations to try after changing the instructions. Record the expected parcel status at the time of each test.",
                ],
            },
            {
                heading: "What does 18 out of 20 tell you?",
                paragraphs: [
                    "Suppose the agent handles 14 of 15 routine enquiries correctly and escalates four of the five cases that need a person. Overall accuracy is 18 out of 20, or 90%. The agent caught only 80% of the cases that required a handover.",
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
        example: "Remove the order number and see when support takes over",
    },
    "/poradniki/synchronizacja-erp-crm": {
        title: "How do you sync an online shop, ERP and CRM?",
        topic: "ERP / CRM",
        description:
            "Decide which system owns each address, resolve duplicate CRM records and resume an order import without creating a second shipping document.",
        lead: "A customer updates their CRM address after an order ships. Their next delivery should go to the new address. The team still needs to know where the first parcel went.",
        sections: [
            {
                heading: "Which address should each system hold?",
                paragraphs: [
                    "For every field, record where it comes from, who may change it and when updates should stop. In this example the shop issues the order number, the CRM keeps the current customer address and the ERP records the address used at dispatch.",
                    "A CRM update changes the suggested address at the next checkout. The original delivery note stays intact. If the parcel is still in the warehouse, a member of staff confirms whether there is time to replace the label.",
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
                    "Suppose the ERP saves a shipping document but the shop misses the confirmation. Before retrying, look up the document using the shop ID and order number. If it exists, send the missing confirmation.",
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
        example: "Duplicate a CRM record and see who resolves the match",
    },
    "/poradniki/api-czy-robot": {
        title: "API or browser automation for invoices?",
        topic: "API",
        description:
            "Compare API access, CSV exports and browser automation for invoices. Test an interrupted download and check totals before the ERP records an entry.",
        lead: "Every week someone downloads invoices from a supplier portal and enters them into the ERP. Before recording a sequence of clicks, find out how soon the accounts team needs each invoice and what happens if an import stops halfway through.",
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
        example: "Change an invoice total and see what the accounts team receives",
    },
    "/poradniki/kontrola-kodu-ai": {
        title: "How can you review AI-generated code?",
        topic: "Code review",
        description:
            "Review a match score check written by AI. Reproduce the error, test both teams’ scores and decide what evidence belongs in a code review.",
        lead: "The official score is 82–76. A draft report says 82–78. The winner and the home score are both correct. How can you show that the AI-generated code lets this particular mistake through?",
        sections: [
            {
                heading: "Write the rule from the editor’s perspective",
                paragraphs: [
                    "An editor can approve a post when both teams’ scores match the official record for that match. If the organiser has yet to confirm the result, the draft should wait. Those two conditions give the reviewer a way to assess both the code and its tests.",
                ],
            },
            {
                heading: "Make the test fail first",
                paragraphs: [
                    "In a controlled run, use a version that only checks the home score. Supply an official result of 82–76 and a draft of 82–78. The test should expect the draft to be blocked. If the code passes it to the editor, the test should fail.",
                    "Read the failure message. An error loading the scoresheet would also interrupt the test, but it tells you nothing about the away score comparison. Look for both pairs of scores, the expected decision and the actual decision.",
                ],
            },
            {
                heading: "Change one detail at a time",
                paragraphs: [
                    "After the fix, repeat the case and try 83–76. This time only the home score differs. Include a matching 82–76 draft so an implementation that blocks everything will fail.",
                    "Finally, remove the official result. The editor should see that confirmation is pending. Before merging, check that the change leaves the official record intact and that the tests define the expected results independently of the code under review.",
                ],
            },
        ],
        takeaway: "What evidence belongs in the review?",
        checklist: [
            "The 82–78 draft and the incorrect decision before the fix.",
            "Results showing that both 82–78 and 83–76 are now blocked.",
            "Confirmation that a matching 82–76 draft reaches the editor.",
            "A separate result for the case without a confirmed score.",
        ],
        example: "See how the test catches an incorrect score",
    },
    "/poradniki/harness-testowy": {
        title: "What is a test harness?",
        topic: "Test harness",
        description:
            "See how a test harness uses controlled inputs to check a draft, record approval and count delivery attempts without publishing a real post.",
        lead: "A test harness prepares data, runs a piece of software and compares its behaviour with an expected outcome. It is particularly useful when a live test would send a message or publish a post.",
        sections: [
            {
                heading: "How do you set up a publishing test?",
                paragraphs: [
                    "Imagine a sports desk checking match reports. Prepare a copy of the scoresheet showing 82–76, a draft post and the editor’s approval status. Replace the publishing service with a local function that records each call and the content it receives.",
                    "Before each run, clear the call history and restore the draft to its starting state. If the outcome depends on test order, check whether a previous run left an approval behind.",
                ],
            },
            {
                heading: "What should the harness record?",
                paragraphs: [
                    "For an incorrect draft of 82–78, the call history should be empty. A matching draft should also produce zero calls before approval. After the editor approves a correct draft, expect one call with the right text and match ID.",
                    "Try approving the same post twice. The count should stay at one. This check can catch a duplicate delivery even if the screen shows a success message both times.",
                ],
            },
            {
                heading: "What still needs a separate test?",
                paragraphs: [
                    "The local function records what the application tried to send. To see whether an external service accepts the request, run an integration test in the provider’s test environment. Include a rejected submission and check whether the editor can see why it failed.",
                ],
            },
        ],
        takeaway: "Can you repeat the test reliably?",
        checklist: [
            "The harness restores the starting data without manual setup.",
            "Each test begins with an empty call history.",
            "The report shows both the call count and the content sent.",
            "Changing the order of the tests leaves the results unchanged.",
        ],
        example: "See how the third test catches the away score error",
    },
};

export default en;
