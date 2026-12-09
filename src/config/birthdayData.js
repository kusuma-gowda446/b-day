/**
 * =========================================================================
 * 🎂 BIRTHDAY EXPERIENCE CONFIGURATION (BEST FRIEND EDITION)
 * =========================================================================
 */

export const birthdayData = {
  // Friend Details
  friendName: "Bestie",
  nickname: "My Forever Best Friend",
  senderName: "Your Best Friend",
  birthdayDate: "Your Special Day",

  // -----------------------------------------------------------------------
  // SCREEN 1: Birthday Welcome
  // -----------------------------------------------------------------------
  screen1: {
    tag: "A Little Surprise For You 💌",
    title: "Happy Birthday,",
    subtitle: "A cheerful digital card crafted just to celebrate you.",
    illustration: "🎁",
    buttonText: "Let's Begin 💗",
    note: "Tip: Turn on the music at top-right for the best experience!"
  },

  // -----------------------------------------------------------------------
  // SCREEN 2: The Birthday Introduction
  // -----------------------------------------------------------------------
  screen2: {
    tag: "Chapter 1 • Celebration Mode",
    heading: "Today is all about celebrating",
    highlight: "you! ❤️",
    badgeText: "Laughter • Trust • Best Friends",
    lines: [
      "It's amazing how a simple friendship turns into one of the brightest parts of everyday life.",
      "Somewhere between all the late-night talks, spontaneous plans, and shared jokes, you became my favorite person to lean on.",
      "You're the friend who brings warmth into every room, turns bad days around, and celebrates every little win like it's huge.",
      "I'm endlessly grateful to have you in my corner, and today I hope you feel just how loved and appreciated you truly are.",
      "You deserve all the joy, laughter, and magic in the world!"
    ]
  },

  // -----------------------------------------------------------------------
  // SCREEN 3: Open Your Surprise (Special Letter in Pink Envelope)
  // -----------------------------------------------------------------------
  screen3: {
    tag: "Chapter 2 • Incoming Delivery",
    heading: "You've Got a Special Note! 💌",
    subheading: "Tap the wax seal to break it open and read what's inside...",
    envelopeText: "TO MY FAVOURITE HUMAN",
    letterMessage: `True friendship is one of life's rarest gifts, and having you in my life feels like winning the lottery. ❤️

Through every busy week, random plot twist, and quiet moment, you've been the constant I can always count on. You listen without judgment, make me laugh until my stomach hurts, and somehow always know how to lift my spirits.

I honestly feel so lucky to do life alongside someone as kind, funny, and genuine as you. May this new year bring you endless peace, exciting adventures, and everything you've been dreaming of.

Thank you for being unapologetically you and for making every year brighter just by being in it.

Happy Birthday! Never stop shining the way you do. ❤️`
  },

  // -----------------------------------------------------------------------
  // SCREEN 4: Our Friendship Story (5 Chapters)
  // -----------------------------------------------------------------------
  screen4: {
    tag: "Chapter 3 • Our Journey",
    heading: "Our Story 📖",
    subheading: "From our first hello to a friendship that feels like home.",
    chapters: [
      {
        id: 1,
        chapterNum: "Chapter 1",
        title: "Where It All Began",
        icon: "🌱",
        accent: "from-pink-100 to-rose-100 text-rose-700 border-rose-200",
        text: "Looking back, it's wild how casually great friendships begin. What started with simple conversations and shared laughs quickly turned into something effortless. Neither of us probably realized back then how much we'd end up meaning to each other—and I'm so glad our paths crossed when they did."
      },
      {
        id: 2,
        chapterNum: "Chapter 2",
        title: "Endless Talks & Inside Jokes",
        icon: "😂",
        accent: "from-amber-100 to-yellow-100 text-amber-800 border-amber-200",
        text: "Somewhere along the way, quick catch-ups turned into hours of talking about everything and nothing at all. Whether we're sharing ridiculous stories, sending each other memes at odd hours, or laughing over something only we understand, there is truly never a dull moment with you."
      },
      {
        id: 3,
        chapterNum: "Chapter 3",
        title: "Through Thick & Thin",
        icon: "✨",
        accent: "from-purple-100 to-indigo-100 text-purple-700 border-purple-200",
        text: "What makes our bond so special isn't just the fun days—it's knowing you're always there when life gets messy. Thank you for every pep talk, every honest piece of advice, and every moment you showed up without hesitation. Having you in my corner makes everything feel a little lighter."
      },
      {
        id: 4,
        chapterNum: "Chapter 4",
        title: "The Best Kind of Family",
        icon: "🫂",
        accent: "from-rose-100 to-pink-100 text-rose-700 border-rose-200",
        isHighlight: true,
        highlightBanner: "⭐ CHEERS TO A LIFETIME FRIENDSHIP! ⭐",
        text: "They say friends are the family you choose, and you're living proof of that. You're my safe space, my favorite hype person, my partner in random adventures, and someone I know I can rely on no matter how busy life gets. No distance or schedule could ever change how much you mean to me."
      },
      {
        id: 5,
        chapterNum: "Chapter 5",
        title: "Here's to What's Next",
        icon: "🥂",
        accent: "from-indigo-100 to-pink-100 text-indigo-800 border-indigo-200",
        text: "As you step into a brand-new year of life, I'm cheering for every goal you're chasing and every dream waiting to come true. May your days be full of warm coffee, spontaneous trips, big milestones, and reasons to smile.\n\nHappy Birthday to my irreplaceable best friend—here's to many more years of growing, laughing, and making memories together! ❤️"
      }
    ]
  },

  // -----------------------------------------------------------------------
  // SCREEN 5: Memory Gallery (Random Photos)
  // -----------------------------------------------------------------------
  screen5: {
    tag: "Chapter 4 • Scrapbook of Memories",
    heading: "Our Memory Gallery 📸",
    subheading: "Snapshots of laughter, adventures, and moments worth keeping forever. Tap any picture to open full view!",
    photos: [
      {
        id: 1,
        title: "Golden Hour Vibes",
        date: "Memory #1",
        caption: "One of those moments that always brings a smile.",
        image: "https://picsum.photos/seed/bestie-moment-1/800/600",
        rotation: "-2deg"
      },
      {
        id: 2,
        title: "The Best Company",
        date: "Memory #2",
        caption: "Never a dull second when we're hanging out.",
        image: "https://picsum.photos/seed/bestie-moment-2/800/600",
        rotation: "2deg"
      },
      {
        id: 3,
        title: "Moments We Cherish",
        date: "Memory #3",
        caption: "From quick coffee runs to talks that last for hours.",
        image: "https://picsum.photos/seed/bestie-moment-3/800/600",
        rotation: "-1.5deg"
      },
      {
        id: 4,
        title: "Random Talks & Laughter",
        date: "Memory #4",
        caption: "Laughing at the most random things together.",
        image: "https://picsum.photos/seed/bestie-moment-4/800/600",
        rotation: "2.5deg"
      },
      {
        id: 5,
        title: "Through Every Season",
        date: "Memory #5",
        caption: "Always someone I can lean on and count on.",
        image: "https://picsum.photos/seed/bestie-moment-5/800/600",
        rotation: "-2.5deg"
      },
      {
        id: 6,
        title: "Unplanned Adventures",
        date: "Memory #6",
        caption: "Spontaneous plans, good food, and pure joy.",
        image: "https://picsum.photos/seed/bestie-moment-6/800/600",
        rotation: "1.5deg"
      },
      {
        id: 7,
        title: "Partner in Crime",
        date: "Memory #7",
        caption: "Always cheering each other on no matter what.",
        image: "https://picsum.photos/seed/bestie-moment-7/800/600",
        rotation: "-2deg"
      },
      {
        id: 8,
        title: "Favorite Days",
        date: "Memory #8",
        caption: "Chapters of our friendship that will stay forever.",
        image: "https://picsum.photos/seed/bestie-moment-8/800/600",
        rotation: "2deg"
      },
      {
        id: 9,
        title: "Forever Besties",
        date: "Memory #9",
        caption: "So grateful our paths crossed and stayed connected.",
        image: "https://picsum.photos/seed/bestie-moment-9/800/600",
        rotation: "-1deg"
      }
    ]
  },

  // -----------------------------------------------------------------------
  // SCREEN 6: Birthday Cake with Interactive Candles
  // -----------------------------------------------------------------------
  screen6: {
    tag: "Chapter 5 • The Main Ritual",
    heading: "Make a Wish! 🎂",
    subheading: "Tap each candle flame or click the button below to blow them out!",
    wishPrompt: "Close your eyes, make your biggest wish, and let this year be your brightest chapter yet! ✨"
  },

  // -----------------------------------------------------------------------
  // SCREEN 7: Final Birthday Letter (Handwritten-style Paper Letter)
  // -----------------------------------------------------------------------
  screen7: {
    tag: "Chapter 6 • Straight From The Heart",
    heading: "A Letter Just For You 📜",
    subheading: "Words of appreciation for an unforgettable friend.",
    salutation: "Dear",
    dateNote: "On your special day",
    badgeText: "Best Friends Forever",
    paragraphs: [
      "I don't say it nearly enough, so today I want to put it into words: having you as my best friend is something I never take for granted.",
      "Life moves so fast, and yet every time we talk or hang out, it feels effortless. From spontaneous hangouts and deep life talks to laughing over the silliest things, you have a gift for turning ordinary days into moments I'll always treasure.",
      "Thank you for always listening when I need to vent, encouraging me when I doubt myself, and celebrating my wins as if they were your own. Your kindness, loyalty, and sense of humor make the world a genuinely better place.",
      "This year, I hope you chase every dream that excites you, find peace in the little things, and surround yourself with people who love you half as much as you deserve. You deserve big adventures, quiet mornings, proud milestones, and endless happiness."
    ],
    highlightQuote: "Happy Birthday to my best friend, my favorite human, and my partner-in-crime! ❤️",
    closingParagraph: "May this next chapter bring you closer to everything you've hoped for, keep your smile bright, and give us a hundred more reasons to celebrate together.",
    closingGreeting: "With lots of love,"
  },

  // -----------------------------------------------------------------------
  // SCREEN 8: Final Surprise
  // -----------------------------------------------------------------------
  screen8: {
    tag: "Chapter 7 • The Grand Finale",
    heading: "HAPPY BIRTHDAY",
    finalQuote: "Grateful for every laugh, every talk, and every year ahead with you. ❤️",
    toast: "Here's to celebrating you today, tomorrow, and through all the incredible adventures yet to come! 🥂✨",
    restartText: "Replay The Experience 🔁"
  }
};
