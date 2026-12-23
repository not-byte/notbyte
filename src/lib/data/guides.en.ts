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
};

export default en;
