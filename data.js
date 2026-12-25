// Edit this file to change the note, the items and the falling icons. Loaded before app.js.
const NOTE=[
"Hey 😊,",
"Thank you for being part of my year, fr fr!!. Every view, reply, share and kind word told me someone was out there cheering, and it kept me building.",
"I mean, even if you didn't do all of that, i'm still grateful lolol 😂",
"I couldn't fit you all under one tree, so I wrapped up some courses and opportunities instead. It's my way of saying THANK YOU for the journey through 2026!",
"I love you, and you've been a huge part of my year. Let's build big, and ship faster in 2027.",
"— Kosi.py"];

// One item per line. Fields:
//  type  "opportunity" or "course"      scope "national" (within Nigeria) or "international"
//  lane  one of LANES                   kind  short label, e.g. "Grant"
//  t title, d what you get, w who can apply / catches, u link
//  end   last moment to apply, Lagos time: "2027-01-15" or "2027-01-15T14:00". Leave out if none.
//  first an earlier step that is also required (sorted by this until it passes), with its label in firstL
//  ok    1 = confirmed on the organiser's page on 25 Dec 2026, 0 = shows "not checked"
// Love messages: paste your Web3Forms access key between the quotes. The key is safe to be public.
// Never put your email address in these files: anyone can read them.
const LOVE_KEY="5d1a3335-f96f-42f2-9854-5d5c2a1775bf";

const LANES=["Hardware","AI & software","Content","Scholarships","Money for my project","Remote jobs"];
const [HW,AI,CO,SC,MO,JO]=LANES, N="national", I="international";
const opp=(scope,lane,kind,t,d,w,u,end,ok=1,x={})=>({type:"opportunity",scope,lane,kind,t,d,w,u,end,ok,...x});
const course=(scope,lane,t,d,w,u,ok=1)=>({type:"course",scope,lane,kind:"Free course",t,d,w,u,ok});
const ITEMS=[
// ---- Opportunities within Nigeria ----
opp(N,CO,"Grant","Wikimedia Nigeria National Funding Program","₦500,000 to ₦3,000,000 for community knowledge projects.","Wikimedians, groups and contributors in Nigeria. One open grant at a time.","https://meta.wikimedia.org/wiki/Nigeria_National_Funding_Program","2026-12-31"),
opp(N,MO,"Business support","cyPHER Cohort 2 (Abuja)","Free business advice, digital tools and training for 40 women.","Women aged 18–35 running a business in AMAC or Lugbe, Abuja. Needs a two-page business plan.","https://thecans.ng/cypher","2027-01-04"),
opp(N,AI,"Hackathon","AICD Global Hackathon, Nigeria round","Build an app and its AI agent, then demo online. The winner goes to the Africa final.","Nigeria teams. Demo day is 10 January.","https://aicommunitydays.ai/hackathon/nigeria","2027-01-05"),
opp(N,SC,"Scholarship","Femi Bewaji Undergraduate Scholarship","Up to ₦350,000 a year for tuition and fees, for up to two sessions.","Nigerians aged 15–24, continuing students at public universities with financial need. Not for fresh students.","https://femibewajifoundation.org/programs/undergraduate","2027-01-08"),
opp(N,MO,"Incubator","FATE Youth Entrepreneurship Incubation (YEIP) 2027","Free six-month incubation with training, mentoring and grant access.","Ages 18–35 living in Lagos State. Finish the WhatsApp finance course first.","https://yeip.thefateschool.org/","2027-01-16"),
opp(N,SC,"Internship","Renaissance Africa Energy Internship 2027","Internship at an energy company in Nigeria.","Students in the listed fields. Check them on the page.","https://renaissanceafricacom.careers.flair.hr/positions/a2dTY000009LXevYAG","2027-01-17"),
opp(N,MO,"Accelerator","GETAccelerated Cohort 5: DeepTech for Impact","₦1 million bootcamp grants for five ventures, plus awards of ₦30 million and ₦20 million.","Early-stage deep tech ventures founded or based in Nigeria. Free to apply.","https://docs.google.com/forms/d/e/1FAIpQLSeHODkHUxbdpQ1uJHLzavz8lYPr9NfsiL7Y5UmFc-5n2Fm5Cw/viewform","2027-01-17"),
opp(N,SC,"Scholarship","StudCO Annual Scholarship Awards 2027","₦200,000 a year, renewable.","Undergraduates in accredited Nigerian universities who use StudCO. The link is a listing: StudCO's own site didn't open.","https://jobs.smartyacad.com/studco-annual-scholarship-awards-2027/","2027-01-25",0),
opp(N,SC,"Scholarship","MRS Oil Nigeria Scholarship 2026/27","School and undergraduate support.","Only children of MRS Oil staff or individual shareholders. Listings disagree on the closing date (31 Dec, 13 Jan or 31 Jan), so ask now.","https://www.mrsoilnigplc.net/scholarship/index.html","",0),

// ---- Scholarships, training and internships abroad ----
opp(I,SC,"Scholarship","Stipendium Hungaricum (Nigerians)","Tuition, monthly stipend, housing help and insurance in Hungary. You pay your own flights.","You need BOTH: documents to the ministry (DSA) by 28 Dec, and the online application by 15 Jan, 2pm.","https://abuja.mfa.gov.hu/en/articles/stipendium-hungaricum-scholarship-20272028-applications-open-until-15-january-2027","2027-01-15T14:00",1,{first:"2026-12-28",firstL:"ministry documents"}),
opp(I,SC,"Scholarship","Gates Cambridge","Fully funded Cambridge postgrad.","Non-UK citizens (the US round has closed). Some courses closed 8 Dec; only courses with the 6 Jan (11:59pm UK) deadline are left. Check yours.","https://www.postgraduate.study.cam.ac.uk/funding","2027-01-07T00:59"),
opp(I,SC,"Scholarship","Europubhealth+ Erasmus Mundus","Public health master's in two European countries, up to €1,400 a month.","Any country, with a bachelor's degree (180 ECTS or equal).","https://www.europubhealth.org/application-procedure/","2027-01-08T13:00"),
opp(I,SC,"Funded PhD","ISTA PhD programme, Austria","Salary, social insurance and tuition.","Science graduates and final-year students. An HND isn't accepted as a bachelor's.","https://phd.pages.ista.ac.at/phd-application-admission/","2027-01-08T15:00"),
opp(I,SC,"Scholarship","Mundus Journalism Erasmus Mundus","Tuition waiver plus €1,400 a month for up to 24 months.","Any nationality, with a relevant degree and at least three months of journalism experience.","https://mundusjournalism.com/admissions","2027-01-10T13:00"),
opp(I,SC,"Summer school","Vienna BioCenter: Talents for Future","Three months of research training with housing, stipend and travel support.","Life science students at eligible universities in Nigeria and other listed countries.","https://training.vbc.ac.at/how-to-apply/","2027-01-11T23:00"),
opp(I,SC,"Scholarship","MEXT Teacher Training, Japan","¥143,000 a month while you train in Japan.","Nigerian teachers with five years of experience. Send a hard copy to the Embassy of Japan in Abuja.","https://www.ng.emb-japan.go.jp/itpr_en/edu.html","2027-01-14T12:00",0),
opp(I,SC,"Scholarship","GEM Erasmus Mundus (maps and Earth data)","Tuition waiver, insurance and €1,400 a month for up to 24 months.","First or upper second class degree in a relevant subject.","https://www.gem-msc.eu/apply-to-gem/","2027-01-15T23:59"),
opp(I,SC,"Funded PhD","EUI Economics PhD, Italy","Grant of €1,685 a month plus tuition and insurance.","Nigerians can use the Italian government grant, unless they also hold EU citizenship.","https://www.eui.eu/apply?id=doctoral-programme-in-economics","2027-01-15T14:00"),
opp(I,SC,"Fellowship","Hansen Leadership Institute, USA","Leadership training with flights, room and board paid.","International students or recent graduates aged 20–25 on 1 July 2027. References are due by the same date.","https://hansenleadershipinstitute.org/apply-now/","2027-01-16T08:55"),
opp(I,AI,"Internship","CERN openlab Summer Student Programme","A computing project in Geneva, with CHF 94 a day.","Bachelor's and master's students in computing or related fields.","https://careers.cern/jobs/cern-openlab-summer-student-programme-2027/","2027-01-21T23:59"),
opp(I,SC,"Fellowship","EMBO Postdoctoral Fellowships","Salary or stipend plus relocation help, for research in Europe.","Life scientists of any nationality, normally within two years of a PhD.","https://www.embo.org/funding/fellowships-grants-and-career-support/postdoctoral-fellowships/","2027-01-22T14:00"),
opp(I,SC,"Scholarship","Perimeter Scholars International, Canada","Physics master's. Full scholarships can cover tuition, housing and flights.","Physics or maths graduates worldwide. No application fee.","https://perimeterinstitute.ca/training/masters-program/psi-how-apply","2027-01-25T05:59"),
opp(I,SC,"Internship","DESY Summer Student Programme, Germany","€28.50 a day, a hostel place and part of your travel.","Physics, natural science or computing students with three years done by summer.","https://summerstudents.desy.de/","2027-01-31"),
opp(I,SC,"Scholarship","NNPC / TotalEnergies International Scholarship","Full-board master's in France.","Nigerian graduates with at least a second class upper from the last five years, and NYSC done.","https://csr-ngscholarship.totalenergies.com/scholarships/tis","2027-01-31"),
opp(I,SC,"Scholarship","Radboud Scholarship, Netherlands","Cuts master's tuition to about €2,771 and covers visa and insurance.","Non-EEA students. There is an application fee.","https://www.ru.nl/en/education/scholarships/radboud-scholarship-programme","2027-01-31T23:59"),
opp(I,SC,"Fellowship","Rockefeller SURF, New York","Ten weeks in a lab with a US$6,500 stipend.","Second or third year undergraduates, international students included.","https://www.rockefeller.edu/education-and-training/surf/","2027-02-01"),

// ---- Hackathons, competitions, fellowships ----
opp(I,AI,"Fellowship","OpenAI Foundation Fellowship","Paid, full-time, two years, building AI at a nonprofit. Nigeria is one of the possible locations.","Software engineers with two or more years of experience.","https://fellowship.sites.openaifoundation.org/","2027-01-07T08:59"),
opp(I,AI,"Game jam","Checkpoint 01: Games for Good","Free online game jam, 8–10 January.","Ages 13–18, worldwide.","https://one.checkpointhacks.org/","2027-01-08T13:00",0),
opp(I,CO,"Competition","World Press Photo Contest 2027","€1,000 per winner, plus €10,000 for Photo of the Year.","Professional photojournalists and documentary photographers. Free to enter.","https://www.worldpressphoto.org/contest/how-to-enter","2027-01-13T13:00"),
opp(I,MO,"Competition","Diamond Challenge","US$12,000 first prize in each track.","Teams of 2–4 secondary school students aged 14–18, with an adult adviser.","https://diamondchallenge.org/competition/","2027-01-14T23:00"),
opp(I,AI,"Hackathon","Syntax Hacks","Free online hackathon with sponsor credits and tools.","High school and university students aged 13+. Solo or up to four.","https://www.syntaxhacks.org/","2027-01-17T23:00"),
opp(I,AI,"Hackathon","Cosmo Hacks","Build a tool for a school or community. US$700 prize pool.","School students aged 13–18 and college students. Solo or up to four.","https://www.cosmohacks.com/rules.html","2027-01-18T23:00"),
opp(I,AI,"Hackathon","Beyond the Prompt 2027","Free 48-hour online AI and automation hackathon, no-code welcome.","Ages 18+, worldwide. Teams with no Australian member get feedback and certificates, not cash.","https://www.fundexglobal.vc/hackathon","2027-01-20T13:00"),
opp(I,AI,"Hackathon","DeveloperWeek 2027 Hackathon","Online challenges with sponsor prizes.","Open worldwide, according to listings. The page blocked my check.","https://developerweek-2027-hackathon.devpost.com/","2027-02-11",0),
opp(I,AI,"Hackathon","Hack-Nation Global AI Hackathon 8","24 hours of building, 27–28 February, with free AI credits.","Join online or at a hub. The application closes earlier: see the page.","https://hack-nation.ai/","2027-02-26"),

// ---- Money for projects ----
opp(I,MO,"Grant","Prezenti Season 3 (Celo)","Up to $50K for Celo apps and agent infrastructure.","Needs a working Celo mainnet deployment. The Frontier pool is nearly used up.","https://forum.celo.org/t/prezenti-season-3-is-open-frontier-anchor-and-boost-grants-for-celo/13714","2026-12-29"),
opp(I,MO,"Grant","BlueDot Short Timelines Orientation Fund","$20k–$50k for up to three months of AI safety work.","Closes at the end of 2026. Some countries are excluded; see the page.","https://bluedot.org/grants/stof","2026-12-31"),
opp(I,MO,"Grant","16VC Founder Grants 2027","Up to $10,000 with no equity, plus up to $100,000 in credits.","Early-stage founders worldwide. The date is provisional and it may close early.","https://tiny.cc/g27","2027-01-04",0),
opp(I,MO,"Award","Digital Prosperity Awards 2027","Three flagship prizes worth $400,000 in total.","Startups, SMEs and civil society groups. Nigeria is a member state.","https://dpa.dco.org/","2027-01-04"),
opp(I,MO,"Grant","Procur3 audit grants","Up to 10% off a smart contract audit, $5,000 at most, from a $100,000 pool.","Teams on any chain. You must book the audit by the date.","https://procur3.io/grants","2027-01-07"),
opp(I,MO,"Grant","Rocket Pool GMC Round 44","Awards for work you already did for Rocket Pool.","Past contributions only. Reply in the forum thread.","https://dao.rocketpool.net/t/round-44-gmc-call-for-retrospective-applications-deadline-is-january-7/4219","2027-01-07"),
opp(I,MO,"Grant","Free Systems Winter Grants","From $250 in OpenRouter credits, for AI and society research.","Six-week programme, 18 January to 1 March.","https://www.freesystems.net/opportunities","2027-01-11"),
opp(I,MO,"Grant","Sampura Research alignment datasets","Up to $100,000 a project, from $500,000 in total.","Research teams. One-page proposal plus short bios.","https://sampura.org/leaderboard/","2027-01-12T00:59"),
opp(I,MO,"Grant","GraphQL 2027 Call for Projects","Maintenance grants for open source.","Maintainers of GraphQL open source projects.","https://graphql.org/blog/2026-12-17-call-for-2027-projects/","2027-01-15"),
opp(I,MO,"Grant","DOE Genesis Mission Platform partnerships","Awards up to $2 million, from about $20 million.","US organisations only.","https://genesismissionconsortium.org/funding-opportunities/platform-rd-partnerships","2027-01-15T23:00"),
opp(I,MO,"Award","Bayer Foundation Women Entrepreneurs Award","€25,000 for women-led health and food businesses.","Women founders of businesses incorporated by 1 December 2025.","https://bayerfoundation-wea.com/","2027-01-25T23:59",0),
opp(I,MO,"Grant","Australia-India Cyber and Critical Tech grants","A$1.4 million in total.","Organisations in Australia and India.","https://dcg.smartygrants.com.au/Round6AICCTP","2027-01-27T07:00"),
opp(I,HW,"Grant","NAVSEA / NSWC Dahlgren NEEC","$300,000 to $450,000 for naval research, including AI, LLMs and autonomy.","Colleges and universities only.","https://www.grants.gov/search-results-detail/364422","2027-01-30"),
opp(I,MO,"Grant","Corrigibility Research Fund","$5k–$35k for AI corrigibility research.","Your application is treated as public.","https://corrigibilityresearch.org/fund/","2027-01-31"),
opp(I,MO,"Prize","Banyan Propulsion Prize","$200,000 a year for two years, from US$2 million.","Nonprofits with a live AI solution and a yearly budget under US$5 million.","https://banyansoftwarefoundation.com/propulsion-prize","2027-03-08T05:59"),
opp(I,MO,"Grant","Horizon Europe: CL4-2027-04-DATA-03","About €35 million, as listed, for decentralised, energy-efficient AI data processing.","For research consortia. Check the budget and country rules on the portal.","https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/topic-details/HORIZON-CL4-2027-04-DATA-03","2027-03-18",0),
opp(I,MO,"Grant","KIEM AI 2027 (Netherlands)","Up to €40,000 for a year of practical AI research.","Dutch research organisations and their partners. First cut-off is 23 March.","https://regieorgaan-sia.nl/calls/kiem-ai-2027","2027-09-14T13:00"),
opp(I,MO,"Grant","Arbitrum Stablecoin Growth Program","200,000 ARB for each of the first 10 teams to reach $10M USDG.","Live protocols that already hold $1M in stablecoins.","https://blog.arbitrum.io/stablecoin-growth-program/","2027-12-31"),
opp(I,MO,"Grant","TEF Entrepreneurship Programme 2027","US$5,000 seed funding, training and mentoring.","African entrepreneurs aged 18+. The portal opens on 1 January.","https://www.tonyelumelufoundation.org/tef-entrepreneurship-programme","2027-03-01"),
opp(I,MO,"Grant","BlueDot Rapid Grants","Up to $20k for AI safety or biosecurity projects.","People taking a promising next step in either field.","https://bluedot.org/grants/rapid"),
opp(I,MO,"Grant","Circle Developer Grants","$10,000 to $100,000 in USDC. Most get $10,000 to $20,000.","Teams building on Circle's platform.","https://www.circle.com/grant"),
opp(I,MO,"Grant","Claude Conjectures research grants","$120,000 plus $100,000 in Claude credits per project.","Biology labs at academic or nonprofit institutions. Reviews start in January.","https://www.anthropic.com/conjectures"),
opp(I,MO,"Grant","Sunlight Fund (Manifund)","About $1K to $50K for early AI safety projects.","Post your project on Manifund.","https://manifund.org/funds/sunlight"),
opp(I,MO,"Grant","Nosana Grants","$5,000 to $50,000 for AI projects.","Projects must run on Nosana's GPU network.","https://nosana.com/grants/"),
opp(I,MO,"Grant","Starknet Seed Grants","Up to $25,000 in STRK.","Teams building on Starknet, not mature projects. Identity checks apply.","https://www.starknet.io/grants/seed-grants/"),
opp(I,MO,"Grant","ChainGPT Web3-AI Grant","Up to $20K in API credits plus $10K cash.","Web3 and AI projects, from idea to live product.","https://www.chaingpt.org/web3-ai-grant"),
opp(I,MO,"Grant","Team1 Mini Grants (Avalanche)","Up to $10,000.","Builders on Avalanche.","https://docs.avax.network/grants/team1-mini-grants"),
opp(I,MO,"Grant","GOAT Network AI Agent Builder Grants","$2,000 base grant.","Agent apps already earning, or live and close to it.","https://www.goat.network/builder-program"),
opp(I,MO,"Grant","Zcash Community Grants","Funding from a pool of about 100,000 ZEC.","Teams improving the Zcash ecosystem.","https://zcashcommunitygrants.org/"),
opp(I,MO,"Grant","Vestra AI Builder Grants","Amount not known.","Only announced in an X post that I couldn't open.","https://x.com/vestrahosting/status/2133588870939713609","",0),

// ---- Yearly programmes and places to search for grants ----
opp(I,MO,"Competition","Africa's Business Heroes","Ten finalists share US$1.5 million. The winner gets US$300,000.","Founders of African businesses. The 2026 round has closed; I found no 2027 dates yet, so watch the page.","https://africabusinessheroes.org/en/"),
opp(I,MO,"Grant","UNICEF Venture Fund","Up to $100,000, no equity, for open-source tech that helps children.","Private companies registered in a UNICEF programme country, not individuals or nonprofits. Check for a current call.","https://www.unicefventurefund.org/"),
opp(I,MO,"Grant directory","Grants.gov","Search every US federal grant.","Each grant sets its own rules, and many are for US organisations only.","https://www.grants.gov/"),
opp(I,MO,"Grant directory","fundsforNGOs","Grant listings for nonprofits and social projects.","Mostly for NGOs.","https://www.fundsforngos.org/",undefined,0),
opp(I,MO,"Grant directory","Devex Funding","Funding listings for global development work.","Some features may need a paid account.","https://www.devex.com/funding",undefined,0),
opp(I,MO,"Grant directory","SBIR.gov","US government research funding for small businesses.","US small businesses only.","https://www.sbir.gov/",undefined,0),
opp(I,MO,"Grant directory","OpenGrants","Search tool for grants.","Check what is free before you sign up.","https://opengrants.io/",undefined,0),
opp(I,MO,"Grant directory","GrantWatch","Grant listings by category.","Full details may need a paid plan.","https://www.grantwatch.com/",undefined,0),

// ---- Remote job boards ----
opp(I,JO,"Job board","We Work Remotely","Remote job listings.","Check each job's country rules.","https://weworkremotely.com/",undefined,0),
opp(I,JO,"Job board","Remote OK","Remote job listings.","Check each job's country rules.","https://remoteok.com/",undefined,0),
opp(I,JO,"Job board","Himalayas","Remote jobs, plus free job alerts and an application tracker.","Check each job's country rules.","https://himalayas.app/"),
opp(I,JO,"Job board","Remotive","Remote jobs. You can browse a selection for free.","Check each job's country rules.","https://remotive.com/"),
opp(I,JO,"Job board","Working Nomads","Remote jobs with free email alerts.","Check each job's country rules.","https://www.workingnomads.com/jobs"),
opp(I,JO,"Job board","JustRemote","Remote jobs in design, marketing, programming, writing and more.","Check each job's country rules.","https://justremote.co/"),
opp(I,JO,"Job board","Wellfound","Startup jobs, where you apply directly to founders.","Not every job is remote. Check location and country rules.","https://wellfound.com/"),
opp(I,JO,"Job board","Dynamite Jobs","Remote jobs, with a free profile.","Check each job's country rules.","https://dynamitejobs.com/"),

// ---- Free courses: Nigerian programmes ----
course(N,AI,"Digital Training Academy","32,000 free learning licences with Coursera, from the Federal Government.","Nigerians 18+. Free, with a certificate. Never pay an agent.","https://dta.education.gov.ng/"),
course(N,AI,"3MTT: 3 Million Technical Talent","Government tech training across Nigeria.","Free. Places depend on the current cohort.","https://3mtt.nitda.gov.ng/"),
course(N,AI,"Google Career Certificates via 3MTT","100,000 scholarships reported, starting January 2027.","Free if you get a place. Register on 3MTT. News reports only: 3MTT's own page didn't mention it.","https://3mtt.nitda.gov.ng/",0),
course(N,HW,"IEEE Nigeria and Cisco e-learning","IoT, networking, Linux, Python and cybersecurity basics.","Free foundation courses. Instructor-led certification is separate.","https://r8.ieee.org/nigeria/elearning2/"),
// ---- Free courses: worldwide ----
course(I,HW,"Circuits and Electronics, MIT OCW","University course materials.","Free. No certificate.","https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"),
course(I,HW,"DigiKey KiCad learning links","PCB design tutorials and videos.","Free.","https://forum.digikey.com/t/helpful-kicad-links-to-learning-resources/39331"),
course(I,HW,"Getting Started in KiCad","Official beginner walk-through.","Free.","https://docs.kicad.org/master/en/getting_started_in_kicad/getting_started_in_kicad.html"),
course(I,HW,"Hugging Face Robotics Course","From classical robotics to robot learning.","Free.","https://huggingface.co/learn/robotics-course"),
course(I,HW,"Lessons in Electric Circuits","Online textbook.","Free. The site blocked my check, but should open in your browser.","https://www.allaboutcircuits.com/textbook/",0),
course(I,HW,"Nand2Tetris","Build a computer from logic gates up.","Free on this site. The Coursera version and its certificate cost money.","https://www.nand2tetris.org/"),
course(I,HW,"Arduino Docs: Learn","Official guides for boards, sensors and code.","Free.","https://docs.arduino.cc/learn/"),
course(I,HW,"Networking Basics, Cisco","How networks work, for beginners.","Free.","https://www.netacad.com/courses/networking-basics"),
course(I,AI,"CS50x","Harvard's intro to computer science.","Free, with a free CS50 certificate if you pass. The verified edX certificate costs money.","https://cs50.harvard.edu/x/"),
course(I,AI,"CS50 AI with Python","AI concepts with real projects.","Free to learn. The verified edX certificate costs money.","https://cs50.harvard.edu/ai/"),
course(I,AI,"Hugging Face Learn","Agents, LLMs and more.","Free. The agents course has a free certificate.","https://huggingface.co/learn"),
course(I,AI,"Kaggle Learn","Short hands-on Python and ML lessons.","Free.","https://www.kaggle.com/learn"),
course(I,AI,"freeCodeCamp","Learn to code by doing.","Free, certificates included.","https://www.freecodecamp.org/"),
course(I,AI,"Practical Deep Learning, fast.ai","Deep learning for people who already code.","Free.","https://course.fast.ai/"),
course(I,AI,"IBM SkillsBuild","AI, cybersecurity and data.","100% free.","https://skillsbuild.org/"),
course(I,AI,"Microsoft Learn","Self-paced cloud, AI and developer lessons.","Free lessons. Official certification exams cost money.","https://learn.microsoft.com/en-us/training/"),
course(I,CO,"HubSpot Content Marketing","Content strategy basics.","Free course and certificate.","https://academy.hubspot.com/courses/content-marketing"),
course(I,CO,"HubSpot Academy","Social, video and email marketing courses.","Free courses.","https://academy.hubspot.com/"),
course(I,CO,"Elements of AI","No-code AI basics for everyone.","Free. The certificate for its follow-up, Building AI, costs money.","https://www.elementsofai.com/"),
course(I,CO,"MTN Skills Academy","Digital skills, from beginner up.","Hundreds of free courses. Some advanced certificates have extra requirements.","https://skillsacademy.mtn.com/"),
];
const LINES=["This one has your name on it.","Your future self says thank you.","Small click, big 2027.","Builders like you should see this.","Send it to a friend who needs it."];
const ICONS=["❄️","🎄","🎁","⭐","🔔","🍬","⛄","🧦","🎅","❄️"];
const PAGE=12; // items shown before "Show more"
