// MODEL
// Static data describing the products shown on the homepage.
// Adding a product is a one-entry change here; no view code needs touching.
// Client projects (e.g. Tsakani Holidays, Popkoorsing4you) are not listed
// here: they live on the portfolio pages of the people who built them.
// `image` is optional: without one, the card shows a styled placeholder.
// `imageFit: "contain"` shows the whole image (e.g. a logo) instead of
// cropping it to fill the card like a screenshot.
// `href` is optional: with one, the whole card links to it (new tab).

export const products = [
  {
    name: "Yelesion Finance",
    href: "https://github.com/HugoC-2006/Finance-Yelesion",
    tag: "Finance",
    description:
      "A finance dashboard for tracking income and spending, with secure sign-in, category charts and a month-by-month spending overview.",
    image: "/yelesion-finance.png",
    imageAlt: "Yelesion Finance login screen",
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
  },
  {
    name: "Ontwikkelomgeving",
    href: "https://github.com/JairModi/leeruitkomsten-project",
    tag: "Education",
    description:
      "A personal development portal for students and their coaches: book coaching sessions, log hours, follow projects, give feedback and track progress on all 48 learning outcomes.",
    image: "/ontwikkelomgeving-logo.svg",
    imageAlt: "Ontwikkelomgeving logo",
    imageFit: "contain",
    stack: ["Laravel", "PHP", "MySQL"],
  },
];
