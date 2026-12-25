import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function AdminUsers() {
  return (
    <Container className="py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
        Administration
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-100">Admin tools</h1>
      <p className="mt-3 max-w-2xl text-slate-300">
        Admins can create, update, and delete student records. These actions are
        checked by the backend as well as the page.
      </p>
      <div className="mt-6">
        <Button as={Link} to="/students">
          Manage student records
        </Button>
      </div>
    </Container>
  );
}
