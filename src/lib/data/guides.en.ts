import type { GuideDictionary } from "./guides";

const en: GuideDictionary = {
  "/poradniki/ile-kosztuje-strona-internetowa": {
    title: "How much does a business website cost?",
    topic: "Websites",
    description: "Compare website quotes by separating design, content, integrations and maintenance. Use our checklist to ask suppliers the right questions.",
    lead: "Two suppliers can quote for the same number of pages and include very different work. Before comparing prices, describe what a customer should be able to do and who will keep the site up to date.",
    sections: [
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
    description: "Use a sales report to estimate the time a task takes, account for exceptions and plan a small automation trial with your existing systems.",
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
    description: "A mockup, a technical trial or a first release? Use a tournament app to see how the question you need to answer determines what you should build.",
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
