// Journal content. Edit text here; the page reads everything from this file.
// `reflection`: write your own paragraph(s). While it is empty, the page shows a "to write" note.
window.JOURNAL = {
  title: "Vaasa International Talents",
  subtitle: "Learning journal · Round 7 · Autumn 2026",
  author: "Sampurna Pal",
  intro:
    "Ten stops across Vaasa between September and December: five competence sessions hosted by five different universities, a VR job interview, group coaching, and two company visits. One of them, at Danfoss, I helped host. Each point on the map opens what happened there, the notes I took on the day, and what I am taking with me.",
  closing: "", // your overall reflection on the programme
  stops: [
    {
      id: "kick-off",
      label: [10, 14], // where the number sits next to the map point (px)
      date: "2026-09-16",
      when: "Wed 16 Sep · 15:45–19:00",
      title: "Kick-off",
      venue: "Hallintotalo, Vaasanpuistikko 10",
      at: [63.09339, 21.60647],
      people: ["Aina Rodríguez Angelet, VIT coordinator"],
      happened:
        "The programme started with greetings from the City of Vaasa, an overview of the region, alumni stories and the practicalities of the autumn: five Wednesday sessions, coaching, company visits, and a learning journal to keep throughout.",
      notes: [],
      takeaways: [],
      reflection: "",
      prompt: "What did you expect from the programme on the first evening, and who did you meet?",
      photos: [
        { src: "photos/5269.jpg", alt: "Projected kick-off title slide: Programme kick-off, 16 September 2026" },
        { src: "photos/5270.jpg", alt: "Printed agenda for the VIT Kick-Off Round 7" },
        { src: "photos/5271.jpg", alt: "My VIT name badge on the table next to the agenda" },
        { src: "photos/5275.jpg", alt: "Slide: what we expected from the participants, including keeping a learning journal" }
      ]
    },
    {
      id: "session-1",
      label: [-21, 0], // where the number sits next to the map point (px)
      date: "2026-09-23",
      when: "Wed 23 Sep · Session 1",
      title: "Know yourself",
      venue: "Åbo Akademi University, Academill",
      at: [63.09841, 21.60137],
      people: ["Jan Kraufvelin, ÅA Career Services", "Melina Hermann, VIT Round 3 alumna"],
      happened:
        "Jan introduced personality assessments used in recruitment and career guidance and acted out the four Thomas PPA styles in a short piece of theatre. Melina spoke about well-being from her own path in Finland, and we designed a personal well-being toolkit in groups.",
      notes: [
        "Tools in use: DISC, Thomas PPA, PAPI, MPS, Big Five, Myers-Briggs, Reiss motivation profile.",
        "My Thomas self-evaluation: Influence 5, Steadiness 5, Dominance 2, Compliance 2.",
        "Jan played 'compliance' in the simulation, and the room recognised it at once.",
        "Well-being is not the same thing as mental health.",
        "We opened with a 'weather report' of our mood. Mine: cloudy, a little gloomy, a kind of sunset.",
        "Language (Swedish around me) made belonging in Vaasa harder at first.",
        "What helps: the freedom to choose my own courses and do what I like."
      ],
      takeaways: [
        "My one concrete well-being action for the week: dance in the shower and play shower songs."
      ],
      reflection: "",
      prompt: "What did the Influence/Steadiness result tell you about how you work with others? Did the shower dancing happen?",
      scores: { Dominance: 2, Influence: 5, Steadiness: 5, Compliance: 2 },
      photos: [
        { src: "photos/5338.jpg", alt: "The red-brick Academill building of Åbo Akademi in Vaasa under a blue sky" },
        { src: "photos/5339.jpg", alt: "Slide: assess yourself on a scale of 1–6 across Dominance, Influence, Steadiness and Compliance" },
        { src: "photos/5342.jpg", alt: "Slide: Thomas personality wheel for the self-evaluation" },
        { src: "photos/5344.jpg", alt: "Slide: Design your wellbeing toolkit" }
      ]
    },
    {
      id: "session-2",
      label: [-21, 6], // where the number sits next to the map point (px)
      date: "2026-09-30",
      when: "Wed 30 Sep · Session 2",
      title: "Working life culture in Finland",
      venue: "University of Vaasa",
      at: [63.10556, 21.59379],
      people: ["Malin Wälitalo-Palo", "Md Yeasin Arafat, VIT alumnus"],
      happened:
        "Malin walked through Finnish history and the traits of Finnish workplaces, using Nokia's many reinventions as an example. Yeasin shared how he found his way into Finnish working life, and what employers look for.",
      notes: [
        "Why does Finland have companies like Wärtsilä? A global perspective and steady investment in education, innovation and technology.",
        "The Nordic playbook: trust, low hierarchy, equality, work-life balance, independence."
      ],
      takeaways: [],
      reflection: "",
      prompt: "Which of the 'top 10 surprises' have you already met at Danfoss or at university?",
      photos: [
        { src: "photos/5371.jpg", alt: "Slide: Nokia as an example, from paper mill to mobile phones" },
        { src: "photos/5372.jpg", alt: "Slide: top 10 things that surprise international employees in Finland" },
        { src: "photos/5373.jpg", alt: "Slide: My Vaasa journey, by Md Yeasin Arafat" },
        { src: "photos/5375.jpg", alt: "Slide: actionable takeaways for newcomers" }
      ]
    },
    {
      id: "session-3",
      label: [10, 8], // where the number sits next to the map point (px)
      date: "2026-10-07",
      when: "Wed 7 Oct · Session 3",
      title: "Multipotentiality and self-pitch",
      venue: "Novia University of Applied Sciences",
      at: [63.10562, 21.59545],
      people: ["Kajsa From, Novia", "Reza Jalalian, VIT alumnus"],
      happened:
        "Kajsa introduced multipotentiality: people who thrive on variety rather than one true calling. We mapped our own mix of interests and skills, then built a self-pitch. Reza showed how a generalist sells that mix in a CV, from responsibility to achievement.",
      notes: [
        "Introduce yourself with: name, what you currently do, one interest, skill or talent.",
        "A pitch is about how you help the employer and why you are relevant, said all at once.",
        "Know your target market: 'I am a… for…'.",
        "Education does not need to come first. They can see it in the CV.",
        "LinkedIn: what story does your profile tell? Education, interests, competencies and direction.",
        "Find your unique selling point and put a hook in the professional summary.",
        "Keep the skills related to the role brief.",
        "To read: the da Vinci book Reza mentioned (something about trust)."
      ],
      takeaways: ["Write my own 30-second self-pitch using the five-question structure."],
      reflection: "",
      prompt: "Write your 30-second pitch here. Which of your interests surprised you when you mapped them together?",
      photos: [
        { src: "photos/5425.jpg", alt: "Slide: superpowers of multipotentialites: idea synthesis, rapid learning, flexibility" },
        { src: "photos/5426.jpg", alt: "Slide: map your multipotentiality, pair share" },
        { src: "photos/5428.jpg", alt: "Slide: crafting your self-pitch in five questions" },
        { src: "photos/5430.jpg", alt: "Slide: three ways to frame your value" },
        { src: "photos/5431.jpg", alt: "Slide: weak versus strong LinkedIn headline, before and after" },
        { src: "photos/5434.jpg", alt: "Slide: a multipotentialite RPG character card" },
        { src: "photos/5435.jpg", alt: "Slide: the 10-second recruiter test" },
        { src: "photos/5437.jpg", alt: "Slide: responsibility versus achievement on a CV" },
        { src: "photos/5441.jpg", alt: "Slide: five rules to remember and next steps" }
      ]
    },
    {
      id: "session-4",
      label: [-4, -12], // where the number sits next to the map point (px)
      date: "2026-10-21",
      when: "Wed 21 Oct · Session 4",
      title: "Networking and LinkedIn",
      venue: "VAMK, Vaasa University of Applied Sciences",
      at: [63.10641, 21.59169],
      people: ["Peter Hellström", "Mikaela Jussila"],
      happened:
        "Peter told the story of his own network, from a small town to ABB and a regional network of 1,200 companies, and how to make a LinkedIn profile searchable. Mikaela showed how she built her professional brand on LinkedIn and where she draws her boundaries.",
      notes: [
        "Peter: built his own moped, then drove 60,000 km in a year; engineering in Vaasa 1994, military service 1995, ABB product development and purchasing 1995–99.",
        "Languages opened a cross-border network: French during studies, then Finnish, Swedish and English at work.",
        "Moved to Novia's predecessor in 1999 for an EU project; the network grew to 1,200 companies.",
        "A searchable profile is the first step. Make a personal brand.",
        "Build your network before you need it, and help other people become visible.",
        "Mikaela: communications professional in the energy sector (Vaasan Sähkö), planetary well-being.",
        "Her yes and no list for networking: setting boundaries is part of the strategy."
      ],
      takeaways: [],
      reflection: "",
      prompt: "What did you change on your own LinkedIn after this session? Who would you add to your 'no' list?",
      photos: [
        { src: "photos/5592.jpg", alt: "Slide: languages opened a cross-border network" },
        { src: "photos/5594.jpg", alt: "Slide: a searchable profile is the first step" },
        { src: "photos/5598.jpg", alt: "Slide: help other people become visible" },
        { src: "photos/5599.jpg", alt: "Mikaela Jussila presenting: building a professional brand and network on LinkedIn" },
        { src: "photos/5600.jpg", alt: "Slide: my networking strategy, the 'no' list" },
        { src: "photos/5602.jpg", alt: "Slide: my game plan for LinkedIn" }
      ]
    },
    {
      id: "session-5",
      label: [10, -4], // where the number sits next to the map point (px)
      date: "2026-10-28",
      when: "Wed 28 Oct · Session 5",
      title: "Applying for a job in Finland",
      venue: "Hanken School of Economics",
      at: [63.09891, 21.61257],
      people: ["Anna Häggblom, entrepreneur and AI adviser (Aveo)", "Reuben Odotei, VIT Round 1 alumnus"],
      happened:
        "Anna, who runs several businesses including AveoAI, AveoHub and her family farm, showed how to look beyond job adverts and use AI to understand employers. Reuben shared how he found a summer job and reviewed CVs and cover letters from the recruiter's side.",
      notes: [
        "Anna's family has farmed the same land since the 1700s, and her businesses grew from it.",
        "AI prompting: let AI ask you the questions, one at a time.",
        "Not everyone is on LinkedIn. Choose the channel for the sector; a phone call is often the best.",
        "With AI, open the source and check the claim. Do the same for companies.",
        "Put yourself in the hiring manager's place.",
        "A simple CV with quantifiable results. Make it shorter, with bullets, and review it.",
        "Avoid unnecessary applications. Add new skills and volunteer activities."
      ],
      takeaways: [],
      reflection: "",
      prompt: "Which change did you make to your own CV or cover letter afterwards?",
      photos: [
        { src: "photos/5664.jpg", alt: "Slide introducing Anna Häggblom, entrepreneur and former AI adviser" },
        { src: "photos/5665.jpg", alt: "Slide: My work: Aveo, AveoAI, AveoHub, Löfgrens jordbruk, Lanttjänst Haapa" },
        { src: "photos/5667.jpg", alt: "Slide: look beyond job adverts" },
        { src: "photos/5668.jpg", alt: "Slide: how Finnish employers recruit, by channel" },
        { src: "photos/5693.jpg", alt: "Reuben Odotei presenting his working life experience" },
        { src: "photos/5695.jpg", alt: "Slide: cover letter review, go straight to the point" }
      ]
    },
    {
      id: "interview",
      label: [10, 14], // where the number sits next to the map point (px)
      date: "2026-11-04",
      when: "Wed 4 Nov · 14:00–16:30",
      title: "VR job interview simulation",
      venue: "XR Laboratory, Åbo Akademi University",
      at: [63.09795, 21.60185],
      people: ["Åbo Akademi XR Lab"],
      happened:
        "In a VR headset I sat an AI-run job interview, then got a full feedback report. Afterwards we worked in a workshop on structuring answers with the STAR method.",
      notes: [
        "Strength: relevant leadership examples, such as deadline reminders and weekly check-ins with my team.",
        "To improve: my AI Hub story had too much background before the action and result.",
        "To improve: when asked how I measured my leadership, I said projects finished and stakeholders were happy, but gave no concrete measure."
      ],
      takeaways: ["Use a concise situation–action–result structure, then state what I learned."],
      reflection: "",
      prompt: "How did it feel to be interviewed by an AI in VR? What would you answer now about measuring your leadership?",
      report: {
        overall: 7.3,
        parts: [
          ["Composure", 7.7],
          ["Knowledge", 7.7],
          ["Engagement", 7.3],
          ["Listening", 7.3],
          ["Delivery", 7.0],
          ["Clarity", 6.7]
        ],
        delivery: [["Eye contact", "70%"], ["Filler words", "15"], ["Pace", "144 wpm"]]
      },
      photos: [
        { src: "photos/5748.jpg", alt: "Me wearing the VR headset at the interview simulator" },
        { src: "photos/5749.jpg", alt: "Me in the VR headset, with the virtual interviewer on the monitor" },
        { src: "photos/5750.jpg", alt: "Feedback screen: delivery, eye contact 70%, 15 filler words, score 7.0" },
        { src: "photos/5753.jpg", alt: "Feedback screen: clarity and focus, score 6.7" },
        { src: "photos/5758.jpg", alt: "Feedback screen: summary, overall score 7.3, key strengths" },
        { src: "photos/5760.jpg", alt: "Feedback screen: key takeaways, use a situation–action–result structure" },
        { src: "photos/5761.jpg", alt: "Workshop slide: structure your answers with STAR" }
      ]
    },
    {
      id: "coaching",
      label: [-4, -12], // where the number sits next to the map point (px)
      date: "2026-11-05",
      when: "Thu 5 Nov · 12:15–14:45",
      title: "Group coaching",
      venue: "Åbo Akademi University",
      at: [63.09885, 21.60085],
      people: ["Anna Bertills, programme coach", "Guest professionals"],
      happened:
        "A small-group conversation (Group 5: Business) with the programme coach and professionals from different fields, about careers, industries and working life in Finland.",
      notes: [],
      takeaways: [],
      reflection: "",
      prompt: "Which professional did you talk to, and what was the one piece of advice you kept?",
      photos: []
    },
    {
      id: "the-switch",
      date: "2026-11-17",
      when: "Tue 17 Nov · 14:00–16:00",
      title: "Company visit: The Switch",
      venue: "The Switch, Yrittäjänkatu 11",
      at: [63.06427, 21.73542],
      people: ["Mette Karlman, HR Business Partner"],
      happened:
        "Mette introduced The Switch, its products, culture and career paths, and what the recruiters look for in an application.",
      notes: [
        "Founded in 2006, 20 years ago; 100% owned by BEMAC.",
        "Sells mostly to Asia and the rest of Europe, very little in Finland.",
        "Business areas: marine (the biggest), renewables and industry. They started with wind turbines.",
        "Their drives generate electricity on ships; shipping aims to be emission-free by 2050.",
        "Values: care for the environment, relaxed, exploring challenges, leading minds, dynamically different."
      ],
      takeaways: ["Be yourself. You do not have to be perfect."],
      reflection: "",
      prompt: "How does The Switch compare with Danfoss, where you work? Could you see yourself there?",
      photos: []
    },
    {
      id: "danfoss",
      date: "2026-12-01",
      when: "Dec 2026",
      title: "Company visit: Danfoss Drives, as a host",
      venue: "Danfoss Drives, Runsorintie 7",
      at: [63.05082, 21.74976],
      people: ["Anna Hakkari (host)", "Riina Suomela, recruitment", "Samuel Adams", "Nitesh Thapa"],
      happened:
        "This time I was on the other side. The group toured the factory, heard about Danfoss' products and recruitment from Riina, and I shared my own career journey as a trainee at Danfoss together with my colleagues Samuel and Nitesh.",
      notes: [],
      takeaways: [],
      reflection: "",
      prompt: "What was it like to tell your story to the group you started the programme with? What did you want them to hear?",
      photos: []
    }
  ]
};
