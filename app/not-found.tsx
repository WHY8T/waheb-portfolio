import Link from "next/link";
export default function NotFound() {
  return (
    <main id="top" className="nf wrap">
      <h1>404</h1>
      <p>This page doesn’t exist, but my work does.</p>
      <div><Link className="btn" href="/">Back to the portfolio</Link></div>
    </main>
  );
}
