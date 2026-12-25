import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: "By creating an account or using Swasthya (BMI and Weight Management System), you agree to comply with these Terms & Conditions. If you do not agree, please discontinue use of the platform.",
  },
  {
    id: "disclaimer",
    title: "2. Health & Medical Disclaimer",
    body: "Swasthya provides BMI classifications using WHO thresholds, daily calorie estimates using the Mifflin-St Jeor equation, and general wellness tips for educational and self-tracking purposes only. It does not replace professional medical advice, diagnosis, or treatment from a qualified doctor or dietitian.",
  },
  {
    id: "account",
    title: "3. Account Responsibilities",
    body: "You are responsible for providing accurate registration details and keeping your password confidential. You agree not to share your account credentials or attempt unauthorized access to another user's records.",
  },
  {
    id: "privacy",
    title: "4. Privacy Policy & Biometric Data",
    body: "We collect only the information needed to operate your account and weight-tracking tools—such as your full name, email address, securely hashed password, and optional biometric entries (height, weight records, and target goals). Passwords are stored using cryptographic hashing, sessions use httpOnly cookies, and your health entries are never sold to third parties.",
  },
  {
    id: "account-help",
    title: "5. Account Support & Data Control",
    body: "You may update your biometric details or request deletion of your account data at any time. If you forget your password, please contact the system administrator to verify and reset access.",
  },
];

export default function Terms() {
  return (
    <section className="bg-slate-900/80 py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Card className="p-6 sm:p-10">
          <div className="border-b border-slate-800 pb-6">
            <p className="text-xs font-bold tracking-wider uppercase text-brand-700">
              Swasthya Legal &amp; Policy
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">
              Terms &amp; Conditions and Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Last updated: December 2026 &bull; Applicable to all Swasthya web
              application users.
            </p>
          </div>

          <div className="mt-6 space-y-6">
            {sections.map((item) => (
              <div key={item.id} id={item.id} className="scroll-mt-20">
                <h2 className="text-base font-bold text-slate-100">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-6">
            <Button as={Link} to="/register">
              Back to Sign Up
            </Button>
            <Button as={Link} to="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
