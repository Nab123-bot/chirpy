import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h2>Page introuvable</h2>
        <p>Cette page n'existe pas ou a été déplacée.</p>
        <p className="auth-card__footer">
          <Link to="/feed">Retourner au fil</Link>
        </p>
      </section>
    </Layout>
  );
}