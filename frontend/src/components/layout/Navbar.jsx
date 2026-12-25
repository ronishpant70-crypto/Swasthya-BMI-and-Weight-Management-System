import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import Container from "./Container";
import Button from "../ui/Button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "BMI", to: "/#features" },
  { label: "Calories", to: "/#features" },
  { label: "Progress", to: "/#how" },
  { label: "Tips", to: "/#features" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const visibleNavLinks = user
    ? [
        { label: "Dashboard", to: "/dashboard" },
        { label: "Profile", to: "/profile" },
        { label: "Weight progress", to: "/progress" },
        { label: "Students", to: "/students" },
        ...(user.role === "admin" ? [{ label: "Admin", to: "/admin" }] : []),
        ...navLinks,
      ]
    : navLinks;

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 bg-slate-950 text-white shadow-xs">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="text-lg font-extrabold tracking-wider uppercase text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          SWASTHYA
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {visibleNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-brand-100">
                Hi, {user.full_name?.split(" ")[0] || "User"}
              </span>
              <Button
                type="button"
                variant="light"
                onClick={handleLogout}
                className="min-h-9 rounded-lg px-4 py-1.5 text-sm font-semibold"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <Button
              as={Link}
              to="/login"
              variant={pathname === "/login" ? "mint" : "light"}
              className="min-h-9 rounded-lg px-4 py-1.5 text-sm font-semibold"
            >
              Sign In
            </Button>
          )}
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/15 bg-black md:hidden"
        >
          <Container className="flex flex-col gap-1 py-3">
            {visibleNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 pt-2 border-t border-white/15">
              {user ? (
                <>
                  <p className="px-3 py-1 text-sm font-medium text-brand-100">
                    Signed in as {user.full_name}
                  </p>
                  <Button type="button" variant="light" onClick={handleLogout}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant={isAuthPage ? "mint" : "light"}
                    onClick={() => setOpen(false)}
                  >
                    Sign In
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    variant="mint"
                    onClick={() => setOpen(false)}
                  >
                    Create Account
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
