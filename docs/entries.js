// Journal content. Edit text here; the page reads everything from this file.
// `reflection`: write your own paragraph(s). While it is empty, the page shows a "to write" note.
window.JOURNAL = {
  title: "Vaasa International Talents",
  subtitle: "Learning journal · Round 7 · Autumn 2026",
  author: "Sampurna Pal",
  intro:
    "Ten stops across Vaasa between September and December: five competence sessions, each held at a different university, a VR job interview, group coaching, and two company visits. One of them, at Danfoss, I helped host. Each point on the map opens what happened there, the notes I took on the day, and what I am taking with me.",
  closing: "Looking back, the programme gave me a vocabulary for things I was already living. I can now describe how I work (Influence and Steadiness), what I bring as someone with many interests, and how Finnish working life runs on trust and independence.\n\nThe most useful thing was the change from knowing advice to using it: a shorter, measurable CV, a pitch that starts with what I can contribute, answers built on situation, action and result, and a network I build before I need it. Ending the autumn by hosting a visit at Danfoss showed me how far I had come, from participant to someone others could learn from. That is the habit I want to keep: keep learning, and help the next person become visible.",
  stops: [
    {
      id: "kick-off",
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
      reflection: "I arrived at the kick-off mostly curious. I knew the programme was about working life in Finland, but not much more. What stayed with me from the evening was the structure: five sessions at five different universities, coaching, company visits, and a journal to keep. It made the autumn feel like a route rather than a course, and that is part of why I chose to tell it as a map.\n\nSeeing so many international students in one room, all trying to find a way into Finnish working life, also made the challenge feel shared instead of personal.",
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
      date: "2026-09-23",
      when: "Wed 23 Sep · Session 1",
      title: "Know yourself",
      venue: "Åbo Akademi University, Academill",
      at: [63.09850, 21.60130],
      nudge: [-32, 0], // moves only the number badge (px) so close stops stay readable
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
      reflection: "Scoring myself Influence 5 and Steadiness 5, with Dominance and Compliance at 2, put words to something I already felt: I work best through people, and I like a calm, steady pace. Watching Jan act out 'compliance' made it obvious how differently each style reacts in the same meeting, which is useful when I work in mixed teams.\n\nMelina's part was more personal for me. Naming my mood as a 'weather report' was easier than I expected. I was honest that language had made belonging in Vaasa harder at first. What helps me is having choices, like picking my own courses. My well-being action for the week was small on purpose: dancing in the shower and playing my shower songs. Keeping it small is what made it doable.",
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
      date: "2026-09-30",
      when: "Wed 30 Sep · Session 2",
      title: "Working life culture in Finland",
      venue: "University of Vaasa",
      at: [63.10556, 21.59379],
      nudge: [-14, 26], // moves only the number badge (px) so close stops stay readable
      people: ["Malin Wälitalo-Palo", "Md Yeasin Arafat, VIT alumnus"],
      happened:
        "Malin walked through Finnish history and the traits of Finnish workplaces, using Nokia's many reinventions as an example. Yeasin shared how he found his way into Finnish working life, and what employers look for.",
      notes: [
        "Why does Finland have companies like Wärtsilä? A global perspective and steady investment in education, innovation and technology.",
        "The Nordic playbook: trust, low hierarchy, equality, work-life balance, independence."
      ],
      takeaways: [],
      reflection: "This session explained some of the things I had noticed but could not name. The 'Nordic playbook' of trust, low hierarchy, equality, work-life balance and independence describes what I see around me: people are trusted to manage their own work, and titles matter less than what you actually do.\n\nThe question of why a small country has companies like Wärtsilä stayed with me. The answer, a global outlook plus steady investment in education, innovation and technology, also tells me what kind of employee these companies value: someone who keeps learning and thinks beyond Finland.",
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
      date: "2026-10-07",
      when: "Wed 7 Oct · Session 3",
      title: "Multipotentiality and self-pitch",
      venue: "Novia University of Applied Sciences",
      at: [63.10562, 21.59545],
      nudge: [26, 6], // moves only the number badge (px) so close stops stay readable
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
      reflection: "This was the session where I felt most seen. I have always had many interests, and I used to worry that it looks unfocused. Kajsa's idea that a multipotentialite thrives on variety rather than one true calling turned that worry into something I can describe as a strength.\n\nThe practical part was even more useful: a pitch is about how I can help the employer and why I am relevant, not my whole background. I learned that education does not have to come first, because it is already in the CV. My task now is to find my unique selling point, put a real hook in my LinkedIn summary, and keep the skills I list tied to the role I want.",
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
      date: "2026-10-21",
      when: "Wed 21 Oct · Session 4",
      title: "Networking and LinkedIn",
      venue: "VAMK, Vaasa University of Applied Sciences",
      at: [63.10641, 21.59169],
      nudge: [-20, -24], // moves only the number badge (px) so close stops stay readable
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
      reflection: "Peter's story showed me that a network is built long before you need it. He built his from a small town to ABB to 1,200 companies, partly because languages opened doors across borders. That gave me a different view of my own languages. They are not only something I lack in Finnish and Swedish, they are also bridges.\n\nTwo ideas I want to keep: make my profile searchable, and help other people become visible, not only myself. Mikaela's 'yes and no' list was a relief too. Networking does not mean connecting with everyone; setting boundaries is part of a good strategy.",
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
      date: "2026-10-28",
      when: "Wed 28 Oct · Session 5",
      title: "Applying for a job in Finland",
      venue: "Hanken School of Economics",
      at: [63.09891, 21.61257],
      nudge: [0, 0], // moves only the number badge (px) so close stops stay readable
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
      reflection: "Anna's own story, from farmland her family has had since the 1700s to several businesses, was a reminder that careers rarely follow one straight line. The advice I am using is very practical: not everyone is on LinkedIn, so choose the channel the sector actually uses, and sometimes a phone call is best.\n\nOn AI, I liked the balance: use it to prepare and to research employers, but open the source and check the claim, and do the same for companies. For my CV I want to think like the hiring manager, keep it short with bullets and measurable results, and stop sending applications that do not really fit.",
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
      date: "2026-11-04",
      when: "Wed 4 Nov · 14:00–16:30",
      title: "VR job interview simulation",
      venue: "XR Laboratory, Åbo Akademi University",
      at: [63.09850, 21.60130],
      nudge: [0, 32], // moves only the number badge (px) so close stops stay readable
      people: ["Åbo Akademi XR Lab"],
      happened:
        "In a VR headset I sat an AI-run job interview, then got a full feedback report. Afterwards we worked in a workshop on structuring answers with the STAR method.",
      notes: [
        "Strength: relevant leadership examples, such as deadline reminders and weekly check-ins with my team.",
        "To improve: my AI Hub story had too much background before the action and result.",
        "To improve: when asked how I measured my leadership, I said projects finished and stakeholders were happy, but gave no concrete measure."
      ],
      takeaways: ["Use a concise situation–action–result structure, then state what I learned."],
      reflection: "Being interviewed by an AI in a VR headset was strange at first, but the feedback was more concrete than any I have had before. An overall score of 7.3 told me I am not starting from zero. My composure and knowledge scored highest, so I can stay calm and I know my material.\n\nThe weak point was clarity. My AI Hub story had too much background before I got to what I did and what happened, and when I was asked how I measured my leadership I talked about projects finishing and stakeholders being happy, without a number. That links straight back to Session 5's advice about measurable results. Next time I will answer in situation, action, result and lesson, and prepare one example with a real measure.",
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
      date: "2026-11-05",
      when: "Thu 5 Nov · 12:15–14:45",
      title: "Group coaching",
      venue: "Åbo Akademi University",
      at: [63.09850, 21.60130],
      nudge: [0, -32], // moves only the number badge (px) so close stops stay readable
      people: ["Anna Bertills, programme coach", "Stefan Damlin, Managing Director, Vaasan Sähkö Oy (previously about 20 years at Wärtsilä)"],
      happened:
        "A small-group conversation (Group 5: Business) with our programme coach Anna Bertills and one guest, Stefan Damlin, Managing Director of Vaasan Sähkö, who spent around 20 years at Wärtsilä before that, about careers, industries and working life in Finland.",
      notes: [],
      takeaways: [],
      reflection: "The small group made it easy to ask the questions I would not ask in a full room. Sitting at the same table as the managing director of Vaasan Sähkö, the energy company where Mikaela from Session 4 works, made the Vaasa energy cluster feel much closer. Hearing someone at that level talk openly about his own career made working life in Finland feel more reachable and less like a closed system.",
      prompt: "Which professional did you talk to, and what was the one piece of advice you kept?",
      photos: []
    },
    {
      id: "the-switch",
      date: "2026-11-17",
      when: "Tue 17 Nov · 14:00–16:00",
      title: "Company visit: The Switch",
      venue: "The Switch, Yrittäjänkatu 11",
      at: [63.06358, 21.73672],
      nudge: [0, 0], // moves only the number badge (px) so close stops stay readable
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
      reflection: "Visiting The Switch showed me a Vaasa company that sells mostly to Asia and the rest of Europe, with marine as its biggest area and a clear role in making shipping emission-free by 2050. It was interesting to compare with what I know from Danfoss, where we are also in drives and the energy transition.\n\nThe line I wrote down from Mette was the simplest: be yourself, you do not have to be perfect. After weeks of learning to polish my pitch, CV and LinkedIn, it was a good reminder that the goal is to be clear and honest, not flawless.",
      prompt: "How does The Switch compare with Danfoss, where you work? Could you see yourself there?",
      photos: []
    },
    {
      id: "danfoss",
      date: "2026-12-01",
      when: "Dec 2026",
      title: "Company visit: Danfoss Drives, as a host",
      venue: "Danfoss Drives, Runsorintie 7",
      at: [63.06064, 21.74090],
      nudge: [0, 0], // moves only the number badge (px) so close stops stay readable
      people: ["Anna Hakkari (host)", "Riina Suomela, recruitment", "Samuel Adams", "Nitesh Thapa"],
      happened:
        "This time I was on the other side. The group toured the factory, heard about Danfoss' products and recruitment from Riina, and I shared my own career journey as a trainee at Danfoss together with my colleagues Samuel and Nitesh.",
      notes: [],
      takeaways: [],
      reflection: "Danfoss was the stop where I changed sides. I started the programme as a participant learning how to get into Finnish working life, and by the end I was standing in front of the same group sharing my own path as a trainee, with my colleagues Samuel and Nitesh.\n\nIt made me realise how much the earlier sessions had become part of how I talk about myself: a clear story, honest about the turns along the way, and focused on what I can contribute. Helping host the visit with Anna Hakkari was also my own small version of Peter's advice: help other people become visible.",
      prompt: "What was it like to tell your story to the group you started the programme with? What did you want them to hear?",
      photos: []
    }
  ]
};
