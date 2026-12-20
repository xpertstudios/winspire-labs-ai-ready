export type Testimonial = {
  quote: string;
  author: string;
  source: string;
  rating: number;
  project: string;
  highlights: string[];
};

/** Verified client feedback transcribed from the supplied Fiverr review records. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Really good experience from start to finish. The seller converted my Lovable app to iOS and Android with Capacitor and also helped fix the small mobile layout issue I noticed during final testing. Communication was consistent, every update was explained clearly, and the seller took time to test the important app flows before finishing. The final files were organized and the handover instructions were simple to follow. Everything I requested was completed properly.",
    author: "lukaschris40",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable app conversion to iOS and Android",
    highlights: ["Clear communication", "Tested delivery", "Organized handover"],
  },
  {
    quote: "Excellent communication and professionalism.",
    author: "ninfa_benoni",
    source: "Verified Fiverr review",
    rating: 5,
    project: "OpenClaw, Hermes and Claude Code AI agent setup",
    highlights: ["Professionalism", "Clear communication"],
  },
  {
    quote:
      "Excellent experience from start to finish! Great communication, fast responses, and all the issues were fixed exactly as requested. The seller even went above and beyond by fixing a few extra things during testing. Everything is working perfectly now, and I highly recommend their services. I'll definitely work with them again!",
    author: "micheladavies",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable, Base44, Firebase and Vercel app fixes",
    highlights: ["Quick responsiveness", "Deep understanding", "Language fluency"],
  },
  {
    quote:
      "Samuel pre-filled all the store metadata, walked me through the App Store Connect setup step by step, and explained everything clearly without making me feel like I was bothering him with questions. He's fast, communicative, went above and beyond. Highly recommend. Will definitely be back for the next project.",
    author: "james_maxxie",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable/Base44 conversion and mobile app publishing",
    highlights: ["Proactive communication", "Politeness", "Quick responsiveness"],
  },
  {
    quote:
      "Outstanding seller. He was very understanding and did his job on time. Highly Recommended",
    author: "creativwebsite",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable, Replit, Base44 and Firebase error fixes",
    highlights: ["Level of cooperation", "Proactive communication", "Quick responsiveness"],
  },
  {
    quote: "Phenomenal work, I will continue our working relationships moving forward.",
    author: "pandgroup",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable, Rork and Supabase web app fixes",
    highlights: ["Politeness", "Proactive communication", "Quick responsiveness"],
  },
  {
    quote: "Professionalism and good communication.",
    author: "ninfa_benoni",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable app conversion to iOS and Android",
    highlights: ["Professionalism", "Good communication"],
  },
  {
    quote:
      'honestly saved my whole project. i built a habit tracker on lovable and it broke into a white screen plus i couldnt add anything, thought i had to start over. he found both problems fast, explained exactly what happened instead of just saying "fixed", and even sorted a couple small things that popped up without charging me more. app works better than it did before it broke. super patient with all my questions too. would come back to him in a heartbeat.',
    author: "joshua_matth",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable and Base44 web app debugging",
    highlights: ["Level of cooperation", "Delivery time", "Proactive communication"],
  },
  {
    quote:
      "Excellent communication throughout the project. The mobile responsiveness issues were fixed and the UI feels much more polished now.",
    author: "ethan_calloway1",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Lovable app conversion and mobile UI improvements",
    highlights: ["Went above and beyond", "Quick responsiveness", "Proactive communication"],
  },
  {
    quote:
      "Honestly didnt expect a $15 fix to go this smooth. My base44/rork app had a white screen issue after login that was driving me crazy, and the seller found the actual root cause fast instead of just guessing. Turned out to be a missing env var on deploy plus a missing fallback, and they fixed both. What really stood out is they explained exactly why it broke so i actually understand it now, and even left a comment in the code for future me. Kept the work scoped, tested the failure case, and didnt touch anything they didnt need to. Super clear communication the whole time. Will def come back for more debugging work. Highly recommend for anyone stuck on a vibe coded app bug.",
    author: "miracle_flow",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Base44 and Rork deployment debugging",
    highlights: ["Root-cause diagnosis", "Clear explanation", "Scoped delivery"],
  },
  {
    quote:
      "Lency got the sideways swing and the faster white trail just right. an amazing person to work with, open communication and over delivered better than i thought even very attentive to informations and details",
    author: "henryjeski8",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Swing animation and trail effect",
    highlights: ["Communication 5.0", "Quality of delivery 5.0", "Value of delivery 5.0"],
  },
  {
    quote:
      "Great experience working with this seller. Communication was easy, and the Roblox sword combat prototype was delivered as discussed. The instructions were clear, and the seller was helpful throughout. Thanks!",
    author: "theocorben",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Roblox sword combat prototype",
    highlights: ["Communication 5.0", "Quality of delivery 5.0", "Value of delivery 5.0"],
  },
  {
    quote:
      "really happy with the work, everything was handled smoothly, communication was very great and the project files were well organized\n\nthanks for making the whole process easy",
    author: "benoitserge",
    source: "Verified Fiverr review",
    rating: 5,
    project: "Project delivery and handover",
    highlights: ["Communication 5.0", "Quality of delivery 5.0", "Value of delivery 5.0"],
  },
  {
    quote:
      "Incredible attention to detail. he was able to write a diagnosis with pricing options so I can choose what I want to fix.",
    author: "jamesmcclaren",
    source: "Verified Fiverr review",
    rating: 5,
    project: "App diagnosis with pricing options",
    highlights: ["Communication 5.0", "Quality of delivery 5.0", "Value of delivery 5.0"],
  },
];
