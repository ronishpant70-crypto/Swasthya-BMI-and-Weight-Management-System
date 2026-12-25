import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to start your health journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Create an account to track your BMI, weight, and wellness progress.
          </p>
          <div className="mt-8 flex justify-center">
            <Button as={Link} to="/register" variant="primary">
              Create an account
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
