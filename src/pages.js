// The main menu, in order. `icon` (from Icon.astro) shows in the phone menu only. The footer shows the same pages without Home, then `more` and Privacy.
export const pages = [
  { name: "Home", href: "/", icon: "home" },
  { name: "About", href: "/about", icon: "user" },
  { name: "Skills", href: "/skills", icon: "layers" },
  { name: "Projects", href: "/projects", icon: "code" },
  { name: "Experience", href: "/experience", icon: "briefcase" },
  { name: "CV", href: "/cv", icon: "file" },
  { name: "Contact", href: "/contact", icon: "mail" },
];
export const more = [
  { name: "GitHub", href: "/github" },
];
