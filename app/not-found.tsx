import Link from "@/components/Go";
import { OldLanguage } from "@/components/OldLanguage";
export default function NotFound() {
  return (
    <div className="page wrap">
      <OldLanguage />
      <h1>This page does not exist</h1>
      <p>It may have moved, or the address has a mistake.</p>
      <p><Link className="button" href="/">Go to the first page</Link></p>
    </div>
  );
}
