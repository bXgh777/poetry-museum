export interface PoemLine {
  id: number;
  text: string;
  translation?: string; // Optional English translation for Bengali verses
  meaning: string;
  startTime?: number; // Optional timestamp in seconds for voice sync
}

export interface Poem {
  slug: string;
  title: string;
  subtitle: string;
  language?: 'English' | 'Bengali';
  date: string;
  accentHue: 'sage' | 'blush';
  backgroundImage: string;
  ambientMusicUrl: string;
  voiceAudioUrl: string;
  curatorIntro: string;
  lines: PoemLine[];
}

export const POEMS: Poem[] = [
    {
    slug: 'parar-pujo',
    title: 'পাড়ার পুজো (Parar Pujo)',
    subtitle: 'Exhibit I — Autumnal Homecoming & Generations',
    language: 'Bengali',
    date: 'December 2026',
    accentHue: 'sage',
    backgroundImage: '/images/parar-pujo-bg.jpg',
    ambientMusicUrl: '/audio/parar-pujo-ambient.mp3',
    voiceAudioUrl: '/audio/parar-pujo-voice.mp3',
    curatorIntro:
      'Step into the golden light of autumn—this manuscript traces a single life from carefree childhood games to family duties, united at last by the neighborhood’s Durga Puja.',
    lines: [
      {
        id: 1,
        text: 'পড়া পড়া খেলার ছলে,',
        translation: 'In the guise of playing at studies,',
        meaning:
          'Captures the innocence of childhood, where even schoolwork feels like make-believe rather than a burden.',
      },
      {
        id: 2,
        text: 'শরতের আবহাওয়ার আলতো ছোঁয়া বোধহয় গায়ে লাগার আগেই ভস্ম হয়ে যায়',
        translation: 'The gentle touch of autumn weather seems to turn to ash before it even brushes the skin,',
        meaning:
          'Reflects how quickly the carefree days of youth and the fleeting beauty of autumn vanish before we truly pause to feel them.',
      },
      {
        id: 3,
        text: 'খেলতে খেলতেই যে কবে বড়ো হয়ে যায় – সময়ের নির্বিশেষ।',
        translation: 'Without notice, one grows up right in the middle of play—indifferent to time.',
        meaning:
          'Marks the silent transition from childhood to adulthood, occurring so gradually that we only recognize it in retrospect.',
      },
      {
        id: 4,
        text: 'কাজের ফাঁকে একটু ব্রেকের তাড়ায় হাত চলে যায় ইন্ডিগো, বা, আই আর সি টি সি - র অ্যাপে',
        translation: 'In the rush for a brief break between work, the hand drifts toward the IndiGo or IRCTC app.',
        meaning:
          'Illustrates adult life away from home, where Durga Puja becomes an urgent longing to book a ticket back to one’s roots.',
      },
      {
        id: 5,
        text: 'মেয়ের জামা, শাশুড়ির শাড়ি, পিসেমশায়ের পাঞ্জাবি,',
        translation: 'A dress for the daughter, a saree for the mother-in-law, a panjabi for the uncle,',
        meaning:
          'Shows the protagonist now as a householder, carrying the joyful responsibility of gifting and caring for an extended family.',
      },
      {
        id: 6,
        text: 'বড়মার থানের কাপড় – এবারের বনাস টা পর্যাপ্ত ই।',
        translation: 'A plain white cloth for the eldest aunt—this year’s bonus is just enough.',
        meaning:
          'Highlights quiet middle-class fulfillment: every generation in the family is accounted for with warmth and dignity.',
      },
      {
        id: 7,
        text: 'ওহঃ! বিট্টুর পকেট মানি … এবারে বিট্টু - এডভান্স ক্লিয়ার করে আই আই টি যাচ্ছে,',
        translation: 'Oh! Bittu’s pocket money… this time Bittu has cleared Advanced and is heading to IIT,',
        meaning:
          'Mirrors the next generation stepping into the same cycle of ambition and academic milestones that the narrator once walked.',
      },
      {
        id: 8,
        text: 'থাক, ওটা সারপ্রাইজ!',
        translation: 'Let it be, that’s a surprise!',
        meaning:
          'A tender, unspoken gesture of pride and affection saved for the festive reunion.',
      },
      {
        id: 9,
        text: 'তবে অন্দরক্ষ্মী অসন্তুষ্ট, একটু গোয়া যাব।',
        translation: 'Yet the lady of the house is displeased—she wishes for a short getaway to Goa.',
        meaning:
          'Introduces a playful, relatable domestic moment contrasting modern vacation dreams with traditional festive plans.',
      },
      {
        id: 10,
        text: 'ব্যাস্ততাকে আশ্রয় দিতে গিয়ে, কাশ বনের মাতোয়ারা টা স্থিরতার সাথে উপলব্ধি করা হয়ে ওঠেনি।',
        translation: 'While giving shelter to busyness, the intoxication of the kash blossoms was never felt with stillness.',
        meaning:
          'A poignant confession that adult hustle often robs us of the quiet stillness needed to savor autumn’s arrival.',
      },
      {
        id: 11,
        text: 'কলেজে, সামথিং টু বি মেড আউট অফ লাইফের চক্করে,',
        translation: 'In college, caught in the whirlwind of “making something out of life,”',
        meaning:
          'Looks back at late-teen and college years consumed by career pressure and self-discovery.',
      },
      {
        id: 12,
        text: 'রকে বাটুলের সাথে চা-এর আড্ডাটা ঠিক জমিয়ে ওঠানো হয়নি তেমন ভাবে',
        translation: 'The tea-time banter on the neighborhood stoop with Batul never quite took off the way it should have.',
        meaning:
          'Mourns the simple, unhurried neighborhood friendships sacrificed in the race to build a future.',
      },
      {
        id: 13,
        text: 'ম্যাডক্স স্কয়ারে প্রেমীদের ভাগে হয়তো ভাগ বসিয়েছিলাম ঠিক ই,',
        translation: 'Perhaps I did claim my share among the lovers gathered at Maddox Square,',
        meaning:
          'Recalls youthful romance and vibrant Kolkata Puja nights spent chasing fleeting excitement.',
      },
      {
        id: 14,
        text: 'তবে, সেই আবেগের ঠিকানাটি তাড়া করে, ভালোবাসার শহরটার দিকে দৃষ্টিপাতে স্নিগ্ধতার ত্রুটি করেছি অনেক বারই।',
        translation: 'Yet while chasing the address of that passion, I often failed to look upon this beloved city with gentle serenity.',
        meaning:
          'Realizes in hindsight that youthful restlessness blinded him to the deeper, calmer beauty of Kolkata itself.',
      },
      {
        id: 15,
        text: 'প্যান্ডেল হপিং, শারদীয়ার শুভেচ্ছা, সব ফাঁকেও,',
        translation: 'Amidst all the pandal hopping and Sharadiya greetings,',
        meaning:
          'Acknowledges the external bustle and social rituals of the festival.',
      },
      {
        id: 16,
        text: 'ঢাকের ডাকে কোমর দুলিয়ে, ধুনুচি নিয়ে এক তাল্ নাচা টা সুকল্পিত।',
        translation: 'Swaying to the call of the dhak, dancing in rhythm with a dhunuchi, remains pure grace.',
        meaning:
          'Celebrates how traditional music and dance dissolve age and status into shared, timeless joy.',
      },
      {
        id: 17,
        text: 'কহিলেন দাদু, ডঃ কহেন – গঙ্গাপ্রাপ্ত হন, চার বছর হলো',
        translation: 'Grandfather used to say, Dr. Kahen—it has been four years since he passed away,',
        meaning:
          'Brings in the wisdom of an elder no longer physically present, anchoring the poem in ancestral memory.',
      },
      {
        id: 18,
        text: 'তাঁর একটি মন্তব্যের দাস ছিলাম সবাই…',
        translation: 'We were all devoted followers of one remark of his…',
        meaning:
          'Shows how a single truth spoken by an elder continues to guide the family across generations.',
      },
      {
        id: 19,
        text: '“জাত্যংশ, বর্গ, চিত্ত… যেথায় ধীর সেথায় যেয়ো…',
        translation: '“Lineage, class, and mind… go wherever stillness resides…”',
        meaning:
          'The grandfather’s philosophical counsel: look beyond worldly divisions and seek inner peace.',
      },
      {
        id: 20,
        text: 'আপন খেয়ালেই নিও সেই জায়গা বেছে,',
        translation: 'Choose that sanctuary according to your own heart’s calling,',
        meaning:
          'Encourages personal freedom—whether one travels far or stays close, true belonging is chosen freely.',
      },
      {
        id: 21,
        text: 'তবে ভায়া, পাড়ার পুজোটা ক-হাত কাছে থেকেই দেখো,',
        translation: 'Yet my dear, witness your neighborhood’s Pujo from just a few arms’ length away,',
        meaning:
          'The emotional climax: no matter how far life takes you, nothing rivals the intimacy of your own para’s Puja.',
      },
      {
        id: 22,
        text: 'ওখানে যে… মা এসেছে ।।”',
        translation: 'For there… the Mother has come home.”',
        meaning:
          'The unifying finale: Goddess Durga’s arrival turns a local street into a shared home where every age, memory, and emotion meets as one.',
      },
    ],
  },
    {
    slug: 'september-into-the-fall',
    title: 'SEPTEMBER — into the fall',
    subtitle: 'Exhibit II — Hearthlight & Changing Winds',
    language: 'English',
    date: 'December 2026',
    accentHue: 'blush',
    backgroundImage: '/images/september-bg.jpg',
    ambientMusicUrl: '/audio/september-ambient.mp3',
    voiceAudioUrl: '/audio/september-voice.mp3',
    curatorIntro:
      'Step softly—this room smells of cinnamon, bonfire smoke, and turning leaves. Click any verse to explore how September sheds summer’s skin and turns quiet melancholy into romance.',
    lines: [
      {
        id: 1,
        text: 'On the brink of falling apart.. eternity gets studded in its place',
        meaning:
          'Captures the threshold of autumn: as leaves and old seasons let go, a timeless, unhurried stillness settles into the air.',
      },
      {
        id: 2,
        text: 'Warmth wrapped, to the new harshes',
        meaning:
          'The tender contrast of bundling up against the very first crisp chill of approaching winter.',
      },
      {
        id: 3,
        text: 'Dancing by the fire place retro,',
        meaning:
          'Evokes nostalgic, old-world coziness—warm hearthlight flickering against cooling evening winds.',
      },
      {
        id: 4,
        text: 'the woodland witch on her way to halloween',
        meaning:
          'Introduces September’s playful mysticism, when the shifting breeze hints at autumn folklore and October magic ahead.',
      },
      {
        id: 5,
        text: "Dumped donut 'bin afresh,",
        meaning:
          'Celebrates simple seasonal indulgences—freshly glazed comfort food made sweeter by the cool weather.',
      },
      {
        id: 6,
        text: 'Baked croissant n muffins',
        meaning:
          'Warm bakery aromas that turn ordinary autumn mornings into small, romantic rituals.',
      },
      {
        id: 7,
        text: 'Speaking life into others alike drizzling rain adding up dews',
        meaning:
          'Reflects on pouring gentle encouragement into everyone around you, like soft September rain nourishing quiet leaves.',
      },
      {
        id: 8,
        text: 'But honey, did you let yourself live ?',
        meaning:
          'A sudden, intimate pause—a loving reminder to stop giving endlessly to the world and savor your own life.',
      },
      {
        id: 9,
        text: 'The tear prompts to the tune, tumbles, dances — caressing the gloom;',
        meaning:
          'Shows how September makes even sadness poetic, turning quiet tears into a graceful waltz rather than heavy despair.',
      },
      {
        id: 10,
        text: 'Crashed so dead, blurred ways to bloom',
        meaning:
          'Like trees shedding their leaves before spring, moments of exhaustion or letting go quietly prepare unseen new growth.',
      },
      {
        id: 11,
        text: 'Scratching the itch, scraping the wounds — hurts soft, healed strong',
        meaning:
          'Revisiting old memories in autumn’s gentle light aches softly at first, yet leaves the heart steadier and wiser.',
      },
      {
        id: 12,
        text: 'mayhem in nocturnal silence,',
        meaning:
          'The quiet storm of thoughts and longing that awakens during long, crisp September nights.',
      },
      {
        id: 13,
        text: 'untamed trail of faded desires burning low,',
        meaning:
          'Past wishes glowing softly like embers—no longer frantic, just warm and lingering.',
      },
      {
        id: 14,
        text: 'Caramelized eve,',
        meaning:
          'Paints the late-afternoon sky in rich amber, honey, and toasted gold tones.',
      },
      {
        id: 15,
        text: 'The cinnamon overpowering the bonfire smoke',
        meaning:
          'A sensory blend of sweetness and woodsmoke that defines the cozy romance of early fall.',
      },
      {
        id: 16,
        text: "Squishy the squirrel, digged it's burrow deep, hidin' its peanuts afar",
        meaning:
          'A whimsical glimpse of nature’s quiet preparation as woodland creatures tuck away treasures before winter.',
      },
      {
        id: 17,
        text: 'Reminiscent regrets abridged,',
        meaning:
          'Old regrets feel smaller and forgiven when viewed through September’s softening lens.',
      },
      {
        id: 18,
        text: 'Sinful singularity, chaotic delicacies;',
        meaning:
          'Embraces the beauty of solitary indulgence—enjoying messy, rich moments entirely on your own terms.',
      },
      {
        id: 19,
        text: 'sentimental intricacies - vintage, ardent — a way of living!',
        meaning:
          'Declares nostalgia and deep feeling not as passing moods, but as an intentional, romantic philosophy of life.',
      },
      {
        id: 20,
        text: 'Timeless tales of gracing harmony in thy cocoon...',
        meaning:
          'Finds sanctuary in retreating inward, wrapped safely like a chrysalis while the season transforms outside.',
      },
      {
        id: 21,
        text: 'Good lord gracious,',
        meaning:
          'An exclamation of awe and gratitude for the sheer beauty of the changing season.',
      },
      {
        id: 22,
        text: "Sep'mber — thou sonorous' !",
        meaning:
          'A closing ode to September itself—resounding like a warm, unforgettable melody that lingers long after it passes.',
      },
    ],
  },
    {
    slug: 'byasto-janala',
    title: 'ব্যস্ত জানলা (Byasto Janala)',
    subtitle: 'Exhibit III — Old Calcutta Mansions & Silent Witnesses',
    language: 'Bengali',
    date: 'December 2026',
    accentHue: 'sage',
    backgroundImage: '/images/byasto-janala-bg.jpg',
    ambientMusicUrl: '/audio/byasto-janala-ambient.mp3',
    voiceAudioUrl: '/audio/byasto-janala-voice.mp3',
    curatorIntro:
      'Look through these weathered iron bars—this old Calcutta window has stood for generations, holding both the lively warmth of bygone evenings and the quiet tragedies it silently witnessed.',
    lines: [
      {
        id: 1,
        text: 'দোতলার বুকে, অবাধ্যতার কাঁটা তারে থাবা বসিয়েছে,',
        translation: 'Upon the chest of the second floor, unruly barbed wire has sunk its claws,',
        meaning:
          'Introduces the neglected upper story of an aging Calcutta house, scarred by rust, decay, and years of abandonment.',
      },
      {
        id: 2,
        text: 'ঝিমিয়ে পড়া স্তব্ধ, নিরুপায় কেরোসিনের আলো ও বে-রঙিন স্বপ্নে মাখা –',
        translation: 'Drowsy and still, smeared with helpless kerosene light and colorless dreams—',
        meaning:
          'Evokes the dim, faded atmosphere of past decades when kerosene lamps lit rooms full of unfulfilled hopes.',
      },
      {
        id: 3,
        text: 'মেটে সিঁড়ি গুলোর মনে, একশো হাজারটা স্মৃতি জড়িয়ে আছে',
        translation: 'Within the minds of the earthen stairs, a hundred thousand memories lie entangled.',
        meaning:
          'Personifies the worn-out staircase as a living archive carrying footsteps, laughter, and sorrow from countless lives.',
      },
      {
        id: 4,
        text: 'হঠাৎ,',
        translation: 'Suddenly,',
        meaning:
          'A sharp pause signaling an abrupt shift from quiet nostalgia into storm and memory.',
      },
      {
        id: 5,
        text: 'মিশ-মিশে কালির মধ্যে ভেসে যায় কিছু নিরক্ষর মায়া-ছবি;',
        translation: 'Within pitch-black ink, a few unlettered, illusory images drift by;',
        meaning:
          'Shadowy, wordless silhouettes of the past surface in the darkness like half-remembered apparitions.',
      },
      {
        id: 6,
        text: 'আষাঢ়ের বুক চিরে নেমেছে গর্জন,',
        translation: 'Tearing through the chest of Ashadh, thunder descends,',
        meaning:
          'Monsoon thunder breaks over old Calcutta, mirroring the emotional tempests the house has endured.',
      },
      {
        id: 7,
        text: 'টুকরো কাঁচের নাড়ি দিয়ে বিগত সাত বর্ষের রক্তিম রহস্য—',
        translation: 'Through the pulse of shattered glass flows the crimson mystery of the past seven years—',
        meaning:
          'Broken windowpanes act like veins holding dark, unspoken histories and tragic secrets.',
      },
      {
        id: 8,
        text: 'লুকিয়ে পড়ে, কেমন থমকে ওঠে সব ।',
        translation: 'Everything hides away, and how suddenly the world freezes still.',
        meaning:
          'Captures the eerie hush that falls over an abandoned room after shock or tragedy strikes.',
      },
      {
        id: 9,
        text: 'দিগন্ত জয় করে, যন্ত্রণায় কাতর হয়ে,',
        translation: 'Conquering the horizon, yet agonized with pain,',
        meaning:
          'Follows the weary journey of travelers and birds that cross vast skies only to arrive exhausted.',
      },
      {
        id: 10,
        text: 'উড়ে আসতে দেখি—',
        translation: 'I watch flying toward me—',
        meaning:
          'The window watches silently as a lone creature seeks refuge on its ledge.',
      },
      {
        id: 11,
        text: 'এক সিক্ত অবিনশ্বর কবুতর,',
        translation: 'A rain-drenched, immortal pigeon,',
        meaning:
          'The drenched pigeon symbolizes enduring resilience—battered by storms yet returning endlessly across generations.',
      },
      {
        id: 12,
        text: 'কয়েক খন্ড ছাদের চরণে, সে মাথা নত করে',
        translation: 'At the feet of a few broken fragments of the roof, it bows its head.',
        meaning:
          'A poignant image of surrender and reverence as the battle-worn bird rests upon the crumbling terrace.',
      },
      {
        id: 13,
        text: 'পূর্ণিমার সন্ধ্যায়, চরিত্রহীন কলঙ্কে পোড়া, আবির –',
        translation: 'On a full-moon evening, scorched by stained disgrace, crimson abir—',
        meaning:
          'Contrasts the festive beauty of moonlit Holi colors with the bitter sting of social judgment and heartbreak.',
      },
      {
        id: 14,
        text: 'এই অর্ধাঙ্গ শিশায় হুংকার ছুঁড়ে মারে,',
        translation: 'Hurls a roar against this half-shattered glass,',
        meaning:
          'Suppressed grief and anger crash silently against the fragile windowpane.',
      },
      {
        id: 15,
        text: 'অশ্লীলতার দাসে সে প্রাণ ব্যাকুল হয়ে ওঠে;',
        translation: 'Enslaved by vulgar cruelty, that soul grows frantic with anguish;',
        meaning:
          'Reflects how harsh societal gossip and cruelty drive a wounded human heart toward desperation.',
      },
      {
        id: 16,
        text: 'অঙ্গবিহীন পর্দাটা লুটিয়ে পড়ে আগলে রাখে,',
        translation: 'The tattered curtain collapses downward to shield and embrace,',
        meaning:
          'Even the torn window curtain tries tenderly to shelter the room’s privacy and pain.',
      },
      {
        id: 17,
        text: 'মুছে যাওয়া সব বিদায় বেলার ধুলো ।',
        translation: 'All the erased dust of farewell hours.',
        meaning:
          'Preserves the lingering traces of final goodbyes that time has otherwise swept away.',
      },
      {
        id: 18,
        text: 'আজ আবার অবেলায়, একতারার সুরটা বড্ড একলা লাগে,',
        translation: 'Today once more, at an untimely hour, the melody of the ektara feels terribly lonely,',
        meaning:
          'A solitary folk note echoes through the afternoon, underscoring deep existential loneliness.',
      },
      {
        id: 19,
        text: 'অতীতের ভাড়ে আজি আমার এই লোহার সর্ব,',
        translation: 'Beneath the weight of the past, my entire iron frame today,',
        meaning:
          'The window’s rusted iron grills feel heavy with all the human sorrow they have silently borne.',
      },
      {
        id: 20,
        text: 'কাহিল হয়ে পড়ে ।',
        translation: 'Grows weary and exhausted.',
        meaning:
          'Even inanimate iron fatigues from witnessing so much melancholy over the years.',
      },
      {
        id: 21,
        text: 'বাহিরে তখন, হাওয়া ঝোড়ো,',
        translation: 'Outside then, the wind turns stormy,',
        meaning:
          'Rising gusts mirror the turbulence of a tragic love story unfolding nearby.',
      },
      {
        id: 22,
        text: 'এক দিস্তা চেনা গল্প এনে ছড়িয়ে দিলো, প্রিয়তমা –',
        translation: 'A familiar ream of stories was brought and scattered by the beloved—',
        meaning:
          'Old love letters and shared memories spill open in the wind like pages of a finished chapter.',
      },
      {
        id: 23,
        text: 'আর, কোকিলের সোহাগ অপেক্ষিত বটের দিকে চেয়ে;',
        translation: 'And gazing toward the banyan tree awaiting the cuckoo’s affection;',
        meaning:
          'Looks out at the ancient banyan tree—a timeless witness to longing, waiting, and unrequited love.',
      },
      {
        id: 24,
        text: 'ভাঙ্গা গলায় গেয়ে গেলো :',
        translation: 'She sang in a broken voice:',
        meaning:
          'Captures the heartbreak of a final farewell sung through trembling tears.',
      },
      {
        id: 25,
        text: "‘আজ জানে..কি..জিদ্ না কারো…’",
        translation: "‘Today, do not insist on leaving…’ (Aaj Jaane Ki Zid Na Karo)",
        meaning:
          'Quotes the iconic ghazal plea to stay just a little longer—turning a tragic separation into an immortal ache.',
      },
      {
        id: 26,
        text: 'ব্যর্থ হৃদয়ের হাহাকারে কত জ্যোৎস্না বেঁধেছে ঘর—',
        translation: 'Within the wails of failed hearts, how much moonlight has built its home—',
        meaning:
          'Moonlight settles inside the empty room, softening the cries of broken-hearted lovers.',
      },
      {
        id: 27,
        text: 'অশ্রু স্রোতে হারিয়ে,',
        translation: 'Lost within streams of tears,',
        meaning:
          'Grief dissolves boundaries between past and present.',
      },
      {
        id: 28,
        text: 'আর্দ্র আঁখির আড়ালে, মৃত ফুলের গভীরে,',
        translation: 'Behind moist eyes, deep inside withered flowers,',
        meaning:
          'Dried, forgotten blossoms hold the silent memory of love that ended too soon.',
      },
      {
        id: 29,
        text: 'ভাঙা কলম ধরে ঝরে পড়ে,',
        translation: 'Clutching a broken pen, there falls away,',
        meaning:
          'Suggests an unfinished final note left behind by someone overwhelmed by despair.',
      },
      {
        id: 30,
        text: 'শেষ নিঃশ্বাস।',
        translation: 'The final breath.',
        meaning:
          'Marks the quiet, devastating end of a life the window could only watch in stillness.',
      },
      {
        id: 31,
        text: 'সুখের পথ... সে এক অচেনা গোপন,',
        translation: 'The path to happiness… it remains an unfamiliar secret,',
        meaning:
          'Reflects on how elusive peace can feel to souls trapped in deep melancholy.',
      },
      {
        id: 32,
        text: 'মিছে আশায়, অভিমানের ঠিকানায়,',
        translation: 'In false hope, at the address of wounded pride,',
        meaning:
          'Human hearts linger at doors of longing and quiet resentment, waiting for solace.',
      },
      {
        id: 33,
        text: 'দুচোখ বেয়ে কত আবেগ জন্মায়—',
        translation: 'Down both eyes, how many emotions are born—',
        meaning:
          'Tears become the birthplace of unspoken empathy and memory.',
      },
      {
        id: 34,
        text: 'অন্তহীন সীমান্তের খোঁজে;',
        translation: 'In search of an endless horizon;',
        meaning:
          'A yearning for release and freedom beyond earthly confinement.',
      },
      {
        id: 35,
        text: 'আজ আবার অবেলায়, একতারার সুরটা বড্ড একলা লাগে,',
        translation: 'Today once more, at an untimely hour, the melody of the ektara feels terribly lonely,',
        meaning:
          'The haunting refrain returns, echoing like a heartbeat that refuses to fade.',
      },
      {
        id: 36,
        text: 'অতীতের ভাড়ে আজি আমার এই লোহার সর্ব,',
        translation: 'Beneath the weight of the past, my entire iron frame today,',
        meaning:
          'Reinforces the window’s burden as a silent keeper of Calcutta’s forgotten histories.',
      },
      {
        id: 37,
        text: 'কাহিল হয়ে পড়ে ।',
        translation: 'Grows weary and exhausted.',
        meaning:
          'Completes the refrain with quiet resignation.',
      },
      {
        id: 38,
        text: 'স্মৃতির প্রেমে, শ্রাবণের সাক্ষাতে, আলো-আঁধারির ঘেরাটোপে,',
        translation: 'In love with memory, in the encounter of Shravan rain, enclosed in light and shadow,',
        meaning:
          'Surrounded by monsoon mist and twilight chiaroscuro, the window remains devoted to every memory it holds.',
      },
      {
        id: 39,
        text: 'আমি এক... ব্যস্ত জানলা ।।',
        translation: 'I am… a busy window.',
        meaning:
          'The defining closing revelation: though abandoned by people, the window is endlessly "busy" guarding lives, birds, storms, and stories.',
      },
    ],
  },
    {
    slug: 'my-garden-gal',
    title: 'MY GARDEN GAL',
    subtitle: 'Exhibit IV — A Grasshopper’s Garden Chronicle',
    language: 'English',
    date: 'December 2026',
    accentHue: 'sage',
    backgroundImage: '/images/my-garden-gal-bg.jpg',
    ambientMusicUrl: '/audio/my-garden-gal-ambient.mp3',
    voiceAudioUrl: '/audio/my-garden-gal-voice.mp3',
    curatorIntro:
      'Crouch down among the clover leaves—this tale is told from the viewpoint of a tiny grasshopper who calls the garden home and adores the maiden who tends it every afternoon.',
    lines: [
      {
        id: 1,
        text: 'Swooshing cold summoned the withered branches,',
        meaning:
          'Sets the brisk, breezy garden atmosphere as cool air rustles through dry twigs.',
      },
      {
        id: 2,
        text: 'Crookie the crow, cawed a little crookedly today',
        meaning:
          'Introduces the garden’s whimsical cast of creatures with a playful, storybook rhythm.',
      },
      {
        id: 3,
        text: 'There came the feminine',
        meaning:
          'Marks the entrance of the maiden caretaker into the garden.',
      },
      {
        id: 4,
        text: 'Slender, slim and sleek',
        meaning:
          'Describes her graceful silhouette from a tiny grasshopper’s upward gaze.',
      },
      {
        id: 5,
        text: 'My Garden Gal',
        meaning:
          'An affectionate refrain claiming her as the beloved guardian of the narrator’s green world.',
      },
      {
        id: 6,
        text: 'The trug carried my adored shrubs, the fresh wood smelled enchanting',
        meaning:
          'A wooden garden basket filled with aromatic plants feels like a treasure chest to a creature living among leaves.',
      },
      {
        id: 7,
        text: 'I flopped and fly through the curtain of greens',
        meaning:
          'Captures the joyful, bouncy hop-and-flutter movement of the grasshopper parting tall blades of grass.',
      },
      {
        id: 8,
        text: 'Glided through the skin to the fist',
        meaning:
          'Shows complete trust as the tiny grasshopper lands gently upon her hand.',
      },
      {
        id: 9,
        text: 'Humming along the mist',
        meaning:
          'Blends garden dew, soft breath, and peaceful afternoon warmth.',
      },
      {
        id: 10,
        text: 'Slender, sleek and slim',
        meaning:
          'Echoes the admiring refrain in gentle variation.',
      },
      {
        id: 11,
        text: 'My Garden Gal',
        meaning:
          'Reaffirms their sweet bond of care and companionship.',
      },
      {
        id: 12,
        text: 'Wormity- Worm-Worm, got stabbed last night',
        meaning:
          'Adds humorous, fairytale drama to the miniature ecosystem of the soil.',
      },
      {
        id: 13,
        text: 'By Uncle Blind - Bobby’s great boots',
        meaning:
          'From an insect’s ground-level perspective, the grandfather’s heavy gardening boots loom like giant landmarks.',
      },
      {
        id: 14,
        text: 'My stomach churned, as I peeped in the trug,',
        meaning:
          'A comedic moment of grasshopper squeamishness peeking over the basket’s edge.',
      },
      {
        id: 15,
        text: "Wormity-Worm-Worm as my extra protein breakie !",
        meaning:
          'Turns the garden mishap into a cheeky joke about an unexpected morning snack.',
      },
      {
        id: 16,
        text: "'t was a heavy resistance against savoring my cully,",
        meaning:
          'Plays with archaic, whimsical phrasing as the grasshopper hesitates over his garden neighbor.',
      },
      {
        id: 17,
        text: 'As the potting bench got ready',
        meaning:
          'Signals the familiar daily ritual of tending seedlings and soil.',
      },
      {
        id: 18,
        text: 'By my Garden Gal',
        meaning:
          'Centers the garden’s daily harmony around her gentle routine.',
      },
      {
        id: 19,
        text: 'Eyes whispering empathy like morning dew unveiled,',
        meaning:
          'Portrays her tender, observant kindness toward even the smallest living creatures.',
      },
      {
        id: 20,
        text: 'Petal kissed silken with a crimson smile evergreen',
        meaning:
          'Blends floral imagery with her warm smile and soft, radiant complexion.',
      },
      {
        id: 21,
        text: 'Hair-locks dancing under the hues of sunrays,',
        meaning:
          'Captures afternoon sunlight catching her hair as she moves through the garden.',
      },
      {
        id: 22,
        text: 'Vest hugging the curves so high,',
        meaning:
          'Sketches her garden attire with storybook charm and admiration.',
      },
      {
        id: 23,
        text: 'Embodying honor, beauty, artistry— so dignified !',
        meaning:
          'Elevates everyday gardening into an art form full of grace and dignity.',
      },
      {
        id: 24,
        text: 'Oh! there came the feminine,',
        meaning:
          'A burst of renewed delight at her presence.',
      },
      {
        id: 25,
        text: 'Slender, sleek and slim',
        meaning:
          'Continues the musical cadence of the grasshopper’s ode.',
      },
      {
        id: 26,
        text: 'My Garden Gal',
        meaning:
          'Anchors the stanza in devotion.',
      },
      {
        id: 27,
        text: 'Rosie the moth, came with the allies,',
        meaning:
          'Introduces a fleeting winged visitor fluttering into the sunny afternoon.',
      },
      {
        id: 28,
        text: 'A whirl of colors gracing the sun,',
        meaning:
          'Paints the bright flutter of wings catching golden light.',
      },
      {
        id: 29,
        text: 'I stridulated in the lovesick air,',
        meaning:
          'Uses the exact biological term for a grasshopper chirping with his wings—a playful romantic serenade.',
      },
      {
        id: 30,
        text: 'As she flew away without a care,',
        meaning:
          'A lighthearted moment of unrequited insect romance as the moth drifts off effortlessly.',
      },
      {
        id: 31,
        text: 'The heaviness settles in my heart so low,',
        meaning:
          'Mock-melancholy after Rosie’s departure.',
      },
      {
        id: 32,
        text: 'As I go grumbling by Uncle Bobby,',
        meaning:
          'The tiny narrator hops past the grandfather muttering under his breath.',
      },
      {
        id: 33,
        text: 'I see my garden gal bows',
        meaning:
          'Shifts focus back to the maiden bending over the flowerbeds with quiet reverence.',
      },
      {
        id: 34,
        text: 'Uncle Bobby, a stature so wise',
        meaning:
          'Honors the grandfather as the gentle patriarch and guardian of the garden.',
      },
      {
        id: 35,
        text: 'Strolls the world, his stick so tall',
        meaning:
          'His walking stick appears towering and majestic from the grass below.',
      },
      {
        id: 36,
        text: "Sense the garden's pulse with his eyes close tight,",
        meaning:
          'Shows his deep, intuitive bond with nature—feeling the life of the soil beyond sight.',
      },
      {
        id: 37,
        text: 'He prunes with care, and whispers low,',
        meaning:
          'Illustrates patient, loving stewardship of every branch.',
      },
      {
        id: 38,
        text: '"Secrets of growth, only nature knows"',
        meaning:
          'Captures the quiet wisdom passed between generations in the garden.',
      },
      {
        id: 39,
        text: 'In this haven of greens, love and laughter flows,',
        meaning:
          'Celebrates the garden as a self-contained sanctuary of warmth and joy.',
      },
      {
        id: 40,
        text: 'Where my garden gal glows and grows,',
        meaning:
          'Mirrors how the maiden blossoms alongside the plants she nurtures.',
      },
      {
        id: 41,
        text: 'With her grandpa so old, making memories worth gold!',
        meaning:
          'Closes on a heartwarming note—treasuring timeless afternoons shared between granddaughter, grandfather, and their tiny permanent resident.',
      },
    ],
  },
    {
    slug: 'chhondoheen-je-se-taal',
    title: 'ছন্দহীন যে সে তাল্ (Chhondoheen Je Se Taal)',
    subtitle: 'Exhibit V — Classical Dance, Raga & Rhythms of Life',
    language: 'Bengali',
    date: 'December 2026',
    accentHue: 'blush',
    backgroundImage: '/images/chhondoheen-taal-bg.jpg',
    ambientMusicUrl: '/audio/chhondoheen-taal-ambient.mp3',
    voiceAudioUrl: '/audio/chhondoheen-taal-voice.mp3',
    curatorIntro:
      'Listen for the soft chime of ghungroos and the hush between classical ragas—this manuscript honors a dancer, her silent partner’s embrace, and the untamed yet sacred rhythm of life.',
    lines: [
      {
        id: 1,
        text: 'বলছি বনলতা,',
        translation: 'Tell me, Banalata,',
        meaning:
          'Opens as an intimate, reflective address to Banalata—evoking classic Bengali poetic tradition and quiet conversation.',
      },
      {
        id: 2,
        text: 'রাগ শোনো ?',
        translation: 'Do you hear the raga?',
        meaning:
          'Invites the listener to tune into the subtle musical undercurrent beneath everyday silence.',
      },
      {
        id: 3,
        text: 'খুব অদ্ভুত লাগে জানো',
        translation: 'It feels so wondrous, you know,',
        meaning:
          'Expresses quiet awe at how deeply music and movement can stir the human spirit.',
      },
      {
        id: 4,
        text: 'উচ্চস্বরের অভাবেও, সে গীত যেন প্রাণ স্পর্শ করে',
        translation: 'Even without a loud voice, that song seems to touch the very soul.',
        meaning:
          'Highlights how true grace and artistry need no spectacle—softness carries the deepest resonance.',
      },
      {
        id: 5,
        text: 'প্রভাত ফেরির ডাকে তোমার শঙ্খধ্বনি সারা দিলে,',
        translation: 'When your conch-shell call answered the dawn procession,',
        meaning:
          'Connects morning cultural rituals with the awakening of devotion, community, and artistic expression.',
      },
      {
        id: 6,
        text: 'আকন্দ গুলো যেমন মেতে ওঠে,',
        translation: 'Just as the wild akanda blossoms burst into celebration,',
        meaning:
          'Nature itself responds joyfully to sacred sound and movement.',
      },
      {
        id: 7,
        text: 'তোমার ওই এক টুকরো ঠোঁটের হাসি যেমন,',
        translation: 'Just like that single fragment of a smile upon your lips,',
        meaning:
          'Focuses on the dancer’s subtle abhinaya (facial expression)—where a faint smile speaks volumes.',
      },
      {
        id: 8,
        text: 'সর্ব গ্লানি, জীর্ণতা বিরোধ করে',
        translation: 'Defies all weariness and decay,',
        meaning:
          'Shows how beauty, grace, and inner poise push back against sorrow and exhaustion.',
      },
      {
        id: 9,
        text: 'এ কেমন মোহময় ছন্দ ওহে,',
        translation: 'Oh, what enchanting rhythm is this,',
        meaning:
          'A lyrical refrain marveling at the spellbinding cadence of dance and life.',
      },
      {
        id: 10,
        text: 'ওই যে...ওই যে, ধুতরো হস্ত- রাগিণীর ঘুঙুরের তালে,',
        translation: 'Look there… right there, the dhatura hand-mudra to the beat of Ragini’s ghungroos,',
        meaning:
          'Captures classical Indian dance vocabulary—delicate hand gestures (mudras) moving in harmony with ankle bells.',
      },
      {
        id: 11,
        text: 'কেমন গগন ভেঙে বর্ষা নামে,',
        translation: 'How the monsoon rains pour down, splitting the sky,',
        meaning:
          'The dancer’s movements evoke the dramatic arrival of rain, turning choreography into elemental storytelling.',
      },
      {
        id: 12,
        text: 'ভয়ানক নয়...ভারী শান্ত সেই তাল,',
        translation: 'Not fierce… profoundly serene is that rhythm,',
        meaning:
          'Clarifies that the storm summoned by her dance carries peace rather than destruction.',
      },
      {
        id: 13,
        text: 'জানো,',
        translation: 'You know,',
        meaning:
          'Creates a gentle conversational pause drawing the reader closer into the scene.',
      },
      {
        id: 14,
        text: 'ঠিক জানি, এক খানি আলতো ছোঁয়া;',
        translation: 'I know for certain, just one gentle touch;',
        meaning:
          'Subtly introduces the quiet, reassuring presence and silent embrace of her partner.',
      },
      {
        id: 15,
        text: 'বিদ্ধ করে সেই যন্ত্রণাময় বিষণ্ণতা,',
        translation: 'Pierces through that painful melancholy,',
        meaning:
          'Shows how tender companionship and artistic flow dissolve lingering inner sorrow.',
      },
      {
        id: 16,
        text: 'এ কেমন মোহময় ছন্দ ওহে,',
        translation: 'Oh, what enchanting rhythm is this,',
        meaning:
          'Returns to the refrain, deepening its emotional resonance.',
      },
      {
        id: 17,
        text: 'অস্ত যায় রবি,',
        translation: 'The sun sets,',
        meaning:
          'Marks dusk descending, shifting the mood toward golden twilight and intimacy.',
      },
      {
        id: 18,
        text: 'রাঘবের পুষ্প-কুঞ্জ যুক্ত, সোনালীর সেই সুর',
        translation: 'Joined with Raghav’s floral bower, that golden melody,',
        meaning:
          'Weaves classical mythic romance (Raghav and Ragini) into the warm evening music.',
      },
      {
        id: 19,
        text: 'মধুর বনে যে সুরে কমলিকা ডানা মেলে,',
        translation: 'In the sweet grove where the lotus-maiden spreads her wings,',
        meaning:
          'Portrays the dancer unfolding effortlessly in full artistic freedom.',
      },
      {
        id: 20,
        text: 'কৃষ্ণচূড়া আগলে থাকা, রাগিণীর জোৎস্না স্নাত রক্তজবা—',
        translation: 'Sheltered by gulmohar trees, Ragini’s moonlight-bathed crimson hibiscus—',
        meaning:
          'Rich Bengali botanical imagery framing passion, grace, and devotion under moonlight.',
      },
      {
        id: 21,
        text: 'যে সুরে সেই ঘন কালীর ফাঁক দিয়ে উঁকি দিচ্ছে,',
        translation: 'In that melody peeking through the gaps of dense darkness,',
        meaning:
          'Music and love shine like soft light breaking through heavy night.',
      },
      {
        id: 22,
        text: 'সেই সুরে শান্ত হয়েছে মাদল হাওয়া,',
        translation: 'In that very melody, the madal-drum breeze has grown calm,',
        meaning:
          'Even the wild folk drumbeats and evening winds settle into quiet harmony around the pair.',
      },
      {
        id: 23,
        text: 'জানো বনলতা,',
        translation: 'You know, Banalata,',
        meaning:
          'Signals the philosophical culmination of the poem.',
      },
      {
        id: 24,
        text: 'রাগ, দাদরা, খেয়ালকে হারিয়ে,',
        translation: 'Surpassing raga, dadra, and khayal alike,',
        meaning:
          'Transcends formal classical rules and meters—suggesting that true love and lived emotion go beyond technical structure.',
      },
      {
        id: 25,
        text: 'রাঘব ও রাগিণীর প্রেমের কি ছন্দহীন যে সে তাল',
        translation: 'What an unscripted, meterless rhythm is the love of Raghav and Ragini,',
        meaning:
          'Honors the silent bond between dancer and partner: their love moves to a natural beat no metronome could measure.',
      },
      {
        id: 26,
        text: 'বনলতা,',
        translation: 'Banalata,',
        meaning:
          'Final intimate invocation before the closing truth.',
      },
      {
        id: 27,
        text: 'এই জীবনের রাগে, কি ছন্দহীন যে সে তাল ।।',
        translation: 'In the raga of this life, what a boundless, unscripted rhythm it is.',
        meaning:
          'Concludes with a tribute to life itself—imperfect, unmeasured, yet profoundly musical when danced with grace.',
      },
    ],
  },
];
