// site.config.mjs — THE ONLY FILE YOU CUSTOMIZE.
// After Hours Plumbing & Heating Ltd. (Steinbach, MB).
// template:'service' = the conversion build (loader, frost hero, objections, reviews carousel).
// Every review below is a real Google review, copied word for word (whitespace tidied only).

export default {
  slug: 'afterhours',
  template: 'service',
  wm: 'After Hours Plumbing & Heating',
  concept: '24/7 Plumbing & Heating in Steinbach, MB',
  // scene: a Steinbach kitchen at 2 a.m. in January, frost on the window, furnace silent.
  // => nocturnal brand navy, one committed accent: the brand orange, read as heat.

  // ---- design (OKLCH; brand navy #253767 + brand orange #f16a34) ----
  font: 'Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Hanken+Grotesk:wght@300..700',
  disp: "'Fraunces',Georgia,serif", sans: "'Hanken Grotesk',system-ui,sans-serif",
  bg: 'oklch(0.17 0.035 266)',
  bg2: 'oklch(0.205 0.045 266)',
  ink: 'oklch(0.955 0.012 80)',
  muted: 'oklch(0.75 0.025 262)',
  accent: 'oklch(0.69 0.18 41)',
  navy: 'oklch(0.348 0.087 266.5)',
  paper: 'oklch(0.955 0.014 82)',
  paperInk: 'oklch(0.235 0.05 266)',
  paperMuted: 'oklch(0.46 0.035 266)',
  ice: 'oklch(0.87 0.045 235)',

  // ---- business facts (from afterhoursplumbing.ca) ----
  phone: { office: '(204) 320-9090', officeTel: '+12043209090', emergency: '(204) 371-2300', emergencyTel: '+12043712300' },
  hours: '8:00 am to 4:30 pm',
  address: { line1: 'Unit 3, 114 Millwork Dr.', city: 'Steinbach', region: 'MB', postal: 'R5G 1W1' },
  directions: 'https://maps.app.goo.gl/T9dT2DwLSHECd1zY7',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2589.349512564413!2d-96.7055323237978!3d49.53455515288611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52c035aa126195d5%3A0x57fe78416c01e2b0!2sAfter%20Hours%20Plumbing%20%26%20Heating!5e0!3m2!1sen!2sca!4v1700054536332!5m2!1sen!2sca',
  googleReviews: 'https://www.google.com/maps?cid=6340637547764507312',
  site: 'https://afterhoursplumbing.ca/',

  // ---- hero ----
  eye: 'Steinbach &amp; southeast Manitoba · Since 2004',
  h1: 'No&nbsp;heat. No&nbsp;water.<br><em>No&nbsp;waiting.</em>',
  lede: 'When the furnace quits at 2 a.m. or the basement starts taking on water, you don’t need a call centre and a two-week wait. You need a local crew that calls back, shows up and fixes it right. That’s been our whole job since 2004.',
  trust: ['14 five-star Google reviews', 'On call 24/7, weekends included', 'Steinbach-based since 2004'],
  ribbon: ['Furnaces', 'Boilers', 'Hot water tanks', 'Gas piping', 'HVAC', 'Water softeners', 'Air make-up units', 'Grain dryers', 'Pressure washer burners', 'Drains &amp; sewer'],

  // ---- the problem (agitate) ----
  problem: {
    k: 'The honest truth',
    h: 'Every contractor says fast, honest and reliable. <em>Then January hits.</em>',
    p1: 'The phone goes to voicemail. The earliest opening is a week from Thursday. And the guy who finally shows up wants to sell you a whole new furnace.',
    p2: 'We started After Hours in 2004 to be the opposite of that. Our name isn’t a slogan. <b>It’s the job description.</b> We’re here after hours, on weekends and at 2 a.m., when it actually matters.',
  },

  // ---- the seven worries ----
  worriesHead: {
    k: 'Seven worries. Seven straight answers.',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    p: 'You’ve probably been burned before. Maybe not by us, but by someone with a van and a nice website. So we won’t ask you to trust our promises. Every quote below is a real Google review, word for word.',
  },
  worries: [
    {
      q: 'I’ll be waiting two weeks with no heat.',
      h: 'Two weeks? Not on our watch.',
      p: 'In a Manitoba winter, two weeks without heat isn’t an inconvenience. It’s frozen pipes and a flooded basement. So we built the whole company around the opposite. We’re on call 24/7, and when it’s urgent, <b>we rearrange our day, not yours.</b> Here’s what that looks like in real life:',
      reviews: [
        { name: 'Hector Dueck', text: 'I called them about an issue I was having with my hot water tank and furnace, they told me they could come the next morning and fix it. However, they had an opening later that day and fixed it the same day, wow!' },
        { name: 'Randy Schroeder', text: '…I called some other companies, among them After hours plumbing and heating. all of them where busy and lined up, but After hours said they would try to pull someone of a job and send him over. sure enough, half an hour later they called and said the guy’s would be here within 2 hours and they were.' },
      ],
    },
    {
      q: 'They’ll just tell me I need a whole new system.',
      h: 'We’d rather fix it. Seriously.',
      p: 'Here’s something you won’t hear from most contractors: <b>we never try to upsell our customers.</b> If a repair will do the job, you’ll hear about the repair. You’ll see every option, repair or replace, with an honest take on each. Then you decide. Our job is to protect your investment, not to sell you a new one.',
      pledge: 'We won’t sell you something you don’t need, and we will always show you all of your options.',
      reviews: [
        { name: 'Pswayze33 Pippy', text: 'Awesome company. Did quick work and were very pleasant. From what I’ve heard from other friends and clients of theirs they are cheaper and better than most places out here.' },
      ],
    },
    {
      q: 'The final bill won’t match the quote.',
      h: 'No mystery line items. Ask us anything, before we start.',
      p: 'You’ll know what you’re paying for before a tool comes off the truck. If something changes once we open things up, <b>you hear it from us first, not from the invoice.</b> Call it old-fashioned. Our customers call it “less than expected.”',
      reviews: [
        { name: 'Jason Martens', text: '…the tech who came out was more than knowledgeable about fixing our drainage issues. Very polite and respectful to me and my family. I even found the invoice to be less than expected, which was very important in these times we live in.' },
        { name: 'Amy Friesen', text: 'Affordable pricing, efficient and pleasant to deal with!' },
      ],
    },
    {
      q: 'I’ll be left in the dark about everything.',
      h: 'You’ll always know what’s happening. And why.',
      p: 'Real people answer our office line and reply to your emails. Our techs explain what broke, how they fixed it and what to watch for, <b>in plain English.</b> No jargon, no shrugging, no “we’ll let you know.”',
      reviews: [
        { name: 'Stephanie Driessen', text: 'We only ever use after hours. Darrel and the team are super friendly and respond quickly to emails and calls. Vince and Wayne are great. They always do a good job at explaining the issue and how they fixed it.' },
      ],
    },
    {
      q: 'They’ll rush the job and disappear.',
      h: 'Fast to arrive. Never rushed once we’re there.',
      p: 'Speed is for the phone call and the drive over. Once we’re in your home, barn or shop, we slow down and do it properly. <b>We treat every job site like our own property</b>, and we clean up before we leave. If we wouldn’t accept it in our own house, we won’t leave it in yours.',
      reviews: [
        { name: 'Dave Matthews', text: 'A tricky and dangerous situation was resolved fast. Great teamwork. From the initial call to my call back from the service manager. The guys that came to perform the work….just excellent.' },
        { name: 'Norm Lajeunesse', text: 'Made time for us when they were short handed. Did a great job. Friendly and knowledgeable. Thanks Guys' },
      ],
    },
    {
      q: 'Once they’re paid, they’re gone.',
      h: 'We’ve been here since 2004. We’re not going anywhere.',
      p: 'We’re a Steinbach company with a shop on Millwork Drive and a team of 19. If something isn’t right after we leave, you call the same number and talk to the same people. And our <b>Service Program</b> brings us back on a schedule, so small problems get caught before they turn into 2 a.m. problems.',
      reviews: [
        { name: 'Randy Schroeder', text: 'So thank you after for making time, doing a great job, friendly professional guy’s who cleaned up after themselves, and guess what. We found our new plumbing and heating company.' },
      ],
    },
    {
      q: 'It’ll die on a weekend and I’ll be stuck.',
      h: 'Furnaces don’t check the calendar. Neither do we.',
      p: 'Nights, weekends, long weekends. Our emergency line is on call 24 hours a day, every day of the year. <b>Save it now</b>, so you’re not searching with a flashlight in your teeth later: <a class="inline-tel" href="tel:+12043712300">(204) 371-2300</a>.',
      reviews: [
        { name: 'Adam Tryhuk', text: 'We woke up in the middle of the night to a septic back up and grey water in the basement so called the emergency line, went to voicemail but received a call back within 10 minutes and a service truck was in our driveway 20 minutes after that. … Huge shoutout to Tanner for saving the day!' },
        { name: 'Grace Hiebert', text: 'Great service…efficient, very knowledgeable and friendly…and all on a long weekend.' },
      ],
    },
  ],
  midCta: 'Every one of those reviews started with <em>a phone call.</em>',

  // ---- the van (their real photo) ----
  van: {
    k: 'Since 2004',
    h: 'From a home office to <em>a team of 19.</em>',
    p: 'After Hours started in 2004 in a small home office with two technicians. We grew customer by customer, employee by employee, site by site. The vans got bigger. The way we work didn’t. Look for the white van with the orange banner.',
    q: 'We treat each job site like our own property, and each employee like a member of our family.',
    facts: [['Founded', '2004, Steinbach'], ['Team', '19 and growing'], ['On call', '24/7, all year']],
  },

  // ---- services ----
  servicesHead: { k: 'What we look after', h: 'Homes. Businesses. <em>Farms.</em>' },
  services: [
    { n: '01', t: 'Residential', tag: 'Trust, protection, peace of mind.', img: 'residential', alt: 'Technician servicing a home heating system',
      p: 'Furnaces, boilers, hot water tanks, gas piping, HVAC and water softeners. Installed right, serviced on time, fixed fast when they quit.' },
    { n: '02', t: 'Commercial', tag: 'Keep your operation thriving.', img: 'commercial', alt: 'Commercial ventilation ductwork',
      p: 'Boilers, furnaces, air make-up units, gas piping, hot water, HVAC, softeners and pressure washer burners. Less downtime, fewer surprises.' },
    { n: '03', t: 'Agricultural', tag: 'Working after hours with you.', img: 'agricultural', alt: 'Manitoba crop field at sunrise',
      p: 'Barn and shop heaters, grain dryers, gas piping, HVAC, softeners and pressure washer burners. You put in long hours, season after season. Like our name says, so do we.' },
  ],
  program: {
    h: 'Be proactive, <em>not reactive.</em>',
    p: 'Enroll in a Service Program for your home, business or farm and we’ll inspect your lines and equipment on a schedule. You pick the day, instead of your furnace picking 2 a.m.',
  },

  // ---- reviews carousel: all 12 written five-star Google reviews, word for word ----
  reviewsHead: { k: 'Straight from Google', h: 'Don’t take our word for it. <em>Take theirs.</em>', p: 'Fourteen five-star reviews on Google. Here’s every one that came with something to say.' },
  reviews: [
    { name: 'Adam Tryhuk', text: 'If you’re ever in a pinch, call these guys! We woke up in the middle of the night to a septic back up and grey water in the basement so called the emergency line, went to voicemail but received a call back within 10 minutes and a service truck was in our driveway 20 minutes after that. Much more reliable than other companies with 24 hour help. They had come, fixed our problem, and left all before we even got a call back from any company in the area offering the same kind of help. Problem was fixed relatively quickly however unsure of the pricing as we have not received the invoice yet…but at the end of the day does that really matter when your basement is filling up with water? Especially grey water? Huge shoutout to Tanner for saving the day!' },
    { name: 'Grace Hiebert', text: 'Great service…efficient, very knowledgeable and friendly…and all on a long weekend.' },
    { name: 'Jason Martens', text: 'Thanks, guys, for the amazing service. The lady on the phone was very delightful to deal with and knowledgeable, and the tech who came out was more than knowledgeable about fixing our drainage issues. Very polite and respectful to me and my family. I even found the invoice to be less than expected, which was very important in these times we live in. Excellent job, guys, and keep up the great work!' },
    { name: 'Hector Dueck', text: 'Awesome service! I called them about an issue I was having with my hot water tank and furnace, they told me they could come the next morning and fix it. However, they had an opening later that day and fixed it the same day, wow! So impressed with After Hours!' },
    { name: 'Stephanie Driessen', text: 'We only ever use after hours. Darrel and the team are super friendly and respond quickly to emails and calls. Vince and Wayne are great. They always do a good job at explaining the issue and how they fixed it.' },
    { name: 'Amy Friesen', text: 'Affordable pricing, efficient and pleasant to deal with!' },
    { name: 'Dave Matthews', text: 'Great experience. We called and they responded. A tricky and dangerous situation was resolved fast. Great teamwork. From the initial call to my call back from the service manager. The guys that came to perform the work….just excellent. Thank you After Hours Plumbing & Heating - 100% would recommend. A local outfit you can trust to get the job done!!' },
    { name: 'Norm Lajeunesse', text: 'Made time for us when they were short handed. Did a great job. Friendly and knowledgeable. Thanks Guys' },
    { name: 'Randy Schroeder', text: 'We had for the past 4 years that we lived at our house used one plumbing service in town who we would call for help when needed. Now our sewer system was clogged and I called this company for help. they said all the guys where busy and they could help us a week later, or to call their after hours service. so I called some other companies, among them After hours plumbing and heating. all of them where busy and lined up, but After hours said they would try to pull someone of a job and send him over. sure enough, half an hour later they called and said the guy’s would be here within 2 hours and they were. So thank you after for making time, doing a great job, friendly professional guy’s who cleaned up after themselves, and guess what. We found our new plumbing and heating company. After Hours😊😊' },
    { name: 'Bonnie Neufeld', text: 'Great service! They responded very quickly and did a fantastic job! I would highly recommend After Hours Plumbing and Heating!' },
    { name: 'Pswayze33 Pippy', text: 'Awesome company. Did quick work and were very pleasant. From what I’ve heard from other friends and clients of theirs they are cheaper and better than most places out here.' },
    { name: 'Spymcby Gaming', text: 'Kind Friendly staff' },
  ],

  // ---- final call ----
  final: {
    k: 'Day or night',
    h: 'Heat out? Water in? <em>Call After Hours.</em>',
    p: 'Emergencies go straight to the 24/7 line. Bookings, quotes and questions go to the office.',
    ps: '<b>P.S.</b> Do one thing before you close this page: save <a href="tel:+12043712300">(204) 371-2300</a> in your phone. It takes five seconds now and saves twenty panicked minutes later, at 2 a.m., with water on the floor.',
  },
};
