import type { GuideDictionary } from "./guides";

const en: GuideDictionary = {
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
        example: "Replay the failing test and run it again after the fix",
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
    "/poradniki/ile-kosztuje-strona-internetowa": {
        title: "How to compare business website quotes",
        topic: "Websites",
        description:
            "Compare website quotes by separating design, content, integrations and maintenance. Use our checklist to ask suppliers the right questions.",
        lead: "Two suppliers can quote for the same number of pages and include very different work. Before comparing prices, describe what a customer should be able to do and who will keep the site up to date.",
        sections: [
            {
                heading: "Which quote costs less after a year?",
                paragraphs: [
                    "Consider two hypothetical quotes in euros. These are sample figures only. A costs €6,000 upfront plus €350 per month. B costs €8,000 upfront plus €150 per month. Costs match after ten months. At twelve months A totals €10,200 and B totals €9,800. Before choosing B, check whether both quotes cover hosting, updates and the same number of support hours.",
                ],
            },
            {
                heading: "Start with one customer enquiry",
                paragraphs: [
                    "Imagine a joinery business that builds fitted kitchens. A customer wants to see a similar kitchen, check that the team works in Gliwice and book a visit to take measurements. A simple page with a gallery, a list of areas served and a phone number they can tap could cover all three.",
                    "Now let the customer upload a floor plan and choose an appointment online. You’ll need to decide which files to accept, where to store them, how to check availability and what to do if two people pick the same slot. The page count could stay exactly the same.",
                ],
            },
            {
                heading: "Count layouts and content separately",
                paragraphs: [
                    "Twelve projects can share one template. The designer creates the layout once, but someone still has to select photos, describe the work and publish each project. Ask how many entries the quote covers and who prepares the content.",
                    "If you add a new kitchen every week, an editor you can use yourself makes sense. If the site changes once a year, compare the cost of the editor with paying the supplier for a single update.",
                ],
            },
            {
                heading: "Compare the first year’s total cost",
                paragraphs: [
                    "Add content preparation, domain registration, hosting, paid extras and planned updates to the design and development fees. Multiply monthly charges by twelve. Check the domain renewal price once any introductory offer ends.",
                    "Ask for separate prices for the basic site and each extra. On a limited budget, you might launch with a gallery and contact details, then add online bookings once you know how often people ask to arrange a visit that way.",
                ],
            },
        ],
        takeaway: "What should you send when asking for a quote?",
        checklist: [
            "A list of your services and the most important action a customer should be able to take on a phone.",
            "The number of projects and languages, plus a list of the photos and text you already have.",
            "Your current website address and the features you need to keep.",
            "Your update schedule and a request for a breakdown of ongoing costs after launch.",
        ],
        example: "Try the message length check in a sample contact form",
    },
    "/poradniki/automatyzacja-w-malej-firmie": {
        title: "Where should a small business start with automation?",
        topic: "Automation",
        description:
            "Use a sales report to estimate the time a task takes, account for exceptions and plan a small automation trial with your existing systems.",
        lead: "Choose a task with a clear starting point and a result you can verify. Combining sales figures from several shops is a good example. You know which files to expect and how to check the report.",
        sections: [
            {
                heading: "Track corrections for a week",
                paragraphs: [
                    "An employee opens the files from each shop, standardises column names, deducts returns, checks the totals and sends the report. On Wednesday, one file is missing, so they pick the task back up that afternoon. Log the work involved both times. Record the time spent waiting for the file separately.",
                    "Separate steps that follow a rule from decisions that need a conversation. Software can check whether all the files have arrived. A manager decides whether to make an exception and send an incomplete report.",
                ],
            },
            {
                heading: "Estimate the work that will remain",
                paragraphs: [
                    "Suppose the team prepares 20 reports a month. At 30 minutes per report, that’s 10 hours of work. After automation, allow five minutes to review each report and another 20 minutes a month for exceptions. That leaves two hours of work.",
                    "In this example, the difference is eight hours a month. Multiply those hours by your own hourly labour cost and subtract the cost of tools and maintenance. If the benefit is small, try a shared file template first and measure again.",
                ],
            },
            {
                heading: "Test a situation the instructions leave out",
                paragraphs: [
                    "Run a trial on a copy of your data. Try an ordinary day, a missing file and a second submission of the same sales figures. For each case, write down the expected result and who should receive an alert.",
                    "For the first few runs, compare the manual and automated reports before sending them. If the totals differ, find the entry that caused the discrepancy and refine the rule. Decide whether to send reports automatically once you can explain the differences.",
                ],
            },
        ],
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
        title: "Proof of concept or MVP? What to build first",
        topic: "Applications",
        description:
            "A mockup, a technical trial or a first release? Use a tournament app to see how the question you need to answer determines what you should build.",
        lead: "A proof of concept (PoC) tests whether you can solve a particular technical problem. A minimum viable product (MVP) is the smallest version of a product that lets someone complete a real task. You may only need one of them.",
        sections: [
            {
                heading: "A mockup tests whether the next step is clear",
                paragraphs: [
                    "Consider a basketball tournament. The scorekeeper has to record a result before the next game starts. If you want to know whether they’ll pick the right teams, a clickable screen with the names, the score and a confirm button is enough.",
                    "Give the mockup to someone who didn’t design it. Ask them to enter a score and correct a mistake. Watch where they hesitate. You can run this test before setting up a server.",
                ],
            },
            {
                heading: "A PoC tests the riskiest assumption",
                paragraphs: [
                    "Suppose the venue sometimes loses its network connection. When it reconnects, will the result be saved exactly once? A small program that sends the same record twice is enough to test this. Success means one correct entry in the game log.",
                    "If the test exposes a problem, you can change the way the data syncs before designing the rest of the interface. If the mechanism is already proven and the risk is low, you can skip a separate PoC.",
                ],
            },
            {
                heading: "An MVP lets staff run a real game",
                paragraphs: [
                    "A first version for one court might let staff select a game, record the score, correct it and check previous results. They should be able to finish the task safely even if they make a mistake. An automatic social media recap can wait.",
                    "After the trial, ask staff when they had to go back to paper. That gives you a concrete starting point for the next release. This example illustrates how to plan the scope of a product. Our Tournament case study describes what we actually delivered.",
                ],
            },
        ],
        takeaway: "How do you choose the next step?",
        checklist: [
            "Use a mockup if you’re unsure how someone will complete a task.",
            "Plan a PoC with a measurable outcome if a technical mechanism is still unproven.",
            "Choose a group to try an MVP if you want to see how the product fits into everyday work.",
        ],
        example: "See what we built for the tournament organisers",
    },
};

export default en;
