import { Link } from "react-router-dom";
import Container from "./Container";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "BMI", to: "/#features" },
  { label: "Calories", to: "/#features" },
  { label: "Progress", to: "/#how" },
  { label: "Tips", to: "/#features" },
  { label: "Terms", to: "/terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="border-t border-slate-800 bg-slate-900/80 py-6"
    >
      <Container className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-300 sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
          <span className="font-extrabold tracking-wider uppercase text-brand-700">
            SWASTHYA
          </span>
          <span className="text-xs text-slate-400">
            &copy; {year} Swasthya. All rights reserved.
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-brand-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
