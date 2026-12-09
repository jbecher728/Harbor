/* Every app on Harbor lives in this one list. index.html (the squares) and app.html (the download pages) both read it.

   How a square behaves:
   - web only (no android)        -> opens the web app directly, no extra page.
   - has a download (android)     -> opens app.html?id=<id>, which offers the web app and the download.
   - page set                     -> opens that page instead (Tip Jar, Vanish's own page, Car Projects).
   - link only                    -> opens the link directly (hardware projects on GitHub).
   - no web, no android, no page  -> "Coming soon" square, always shown at the end.

   Fields: id, name, icon, desc (short, for the square), about (one or two sentences for the app page),
           web (web app URL), android (APK link that always points to the newest release), page,
           link (a plain link, e.g. a GitHub project, opened directly). */
const APPS = [
  { id: "tip", name: "Tip Jar", icon: "icons/tipjar.svg", page: "tip.html",
    desc: "Like the apps? Chip in to help keep them free." },

  { id: "vanish", name: "Vanish", icon: "icons/vanish.svg", page: "vanish/",
    desc: "Gets data brokers to delete what they hold on you.",
    web: "vanish/app/",
    android: "https://github.com/jbecher728/Vanish-Data/releases/latest/download/Vanish.apk" },

  { id: "shell", name: "Shell", icon: "icons/shell.png",
    desc: "Private personal growth across the six areas of life.",
    about: "A private personal growth app built around the six areas of life: short lessons, a daily planner, journal and check-ins. Everything stays on your device.",
    web: "https://jbecher728.github.io/Successful-life/",
    android: "https://github.com/jbecher728/Successful-life/releases/latest/download/successful-life-arm64.apk" },

  { id: "bodizen", name: "BodiZen", icon: "icons/bodizen.png",
    desc: "Strength, stretching and pain relief in one calm app.",
    about: "Exercises, body care and pain and tension relief in one calm app, with reminders to see a professional first when it matters.",
    web: "https://jbecher728.github.io/BodiZen/",
    android: "https://github.com/jbecher728/BodiZen/releases/latest/download/bodizen-arm64.apk" },

  { id: "spark", name: "Spark", icon: "icons/spark.svg",
    desc: "Random ideas, one tap at a time.",
    about: "Random ideas on tap: open-loop hooks, self-improvement ideas and creative prompts, plus short lessons and quizzes.",
    web: "https://jbecher728.github.io/Spark/",
    android: "https://github.com/jbecher728/Spark/releases/latest/download/app-release.apk" },

  { id: "readtheroom", name: "ReadTheRoom", icon: "icons/readtheroom.svg",
    desc: "An honest read of any chat, plus what to say next.",
    web: "https://jbecher728.github.io/ReadTheRoom/" },

  { id: "mindbound", name: "Mindbound", icon: "icons/mindbound.svg",
    desc: "One or two great ideas from great books, every day.",
    web: "https://jbecher728.github.io/MindBound/" },

  { id: "littlesteps", name: "Little Steps", icon: "icons/little-steps.png",
    desc: "A baby planner for both parents, bump to toddler.",
    about: "A shared baby planner for both parents, from pregnancy through the toddler years.",
    web: "https://jbecher728.github.io/Little-Steps/",
    android: "https://github.com/jbecher728/Little-Steps/releases/latest/download/LittleSteps.apk" },

  { id: "luckynumbers", name: "Lucky Numbers", icon: "icons/lucky-numbers.png",
    desc: "Weekly picks for Powerball, Mega Millions and NY Lotto.",
    web: "https://jbecher728.github.io/Lucky-Numbers/" },

  { id: "recipes", name: "Recipes", icon: "icons/recipes.svg",
    desc: "Step-by-step recipes you can check off as you cook.",
    web: "https://jbecher728.github.io/Recipes/" },

  { id: "tell", name: "Tell", icon: "icons/tell.svg",
    desc: "X-rays top trading bots, then paper trades what works.",
    web: "https://jbecher728.github.io/Tell/" },

  { id: "lastdrop", name: "Last Drop", icon: "icons/last-drop.svg",
    desc: "Blood trail tracking and property maps for deer hunters.",
    about: "A free blood trail and hunting-property app for deer hunters: a Blood Cam that makes blood specks stand out, GPS tracking, stands, trails and a season log. No account, and everything stays on your phone.",
    android: "https://github.com/jbecher728/Last-Drop/releases/latest/download/LastDrop.apk" },

  { id: "nightvision", name: "Night Vision", icon: "icons/nightvision.svg",
    desc: "Open source thermal night vision goggles and binoculars.",
    link: "https://github.com/jbecher728/OSTNV-1" },

  { id: "car", name: "Car Projects", icon: "icons/carprojects.svg", page: "car.html",
    desc: "Car phones and an AI car computer, all open source." },

  { id: "flipside", name: "Flipside", icon: "icons/flipside.svg",
    desc: "Free real estate deal analysis, no paywalls." },
];

/* Where a square should go, or "" for Coming soon. */
function appLink(a) {
  if (a.page) return a.page;
  if (a.android) return "app.html?id=" + encodeURIComponent(a.id);
  return a.web || a.link || "";
}
