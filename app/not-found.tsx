import Link from "@/components/Go";
export default function NotFound() {
  return (
    <div className="page wrap">
      <h1>This page does not exist</h1>
      <p>The site was reorganised around roles, so some older pages were removed.</p>
      <p><Link className="button" href="/">See the roles</Link></p>
    </div>
  );
}
