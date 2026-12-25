import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page wrap">
      <h1>This page does not exist</h1>
      <p>FreeSkills now focuses on one path, so older pages were removed.</p>
      <p><Link className="button" href="/">Go to the syllabus</Link></p>
    </div>
  );
}
