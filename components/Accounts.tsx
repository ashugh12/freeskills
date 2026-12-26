import { CompanyLogo } from "@/components/CompanyLogo";
import { joins, platforms } from "@/content/platforms";
import { T } from "@/lib/say";

/** One account on each platform, before applying. In alphabetical order, and open about the referral. */
export const Accounts = () => (
  <section className="accounts" aria-labelledby="accounts">
    <h3 className="sub" id="accounts"><T>Create your account first</T></h3>
    <p><T>One profile on each platform is enough. Then you can apply to every role there.</T></p>
    <ul>{joins.map(({ id, line }) => { const p = platforms.find((x) => x.id === id)!; return (
      <li key={id}>
        <CompanyLogo id={id} name={p.name} />
        <h4>{p.name}</h4>
        <p><T>{line}</T></p>
        <p className="accounts-know"><b><T>Know first.</T></b> <T>{p.know}</T></p>
        <a className="button" href={p.referral} target="_blank" rel="sponsored noopener noreferrer"><T name={p.name}>{"Join {name}"}</T><span className="sr-only"> <T>(opens in a new tab)</T></span></a>
      </li>
    ); })}</ul>
    <p className="disclosure"><T>These are my referral links. If you are hired, I may earn some money. You pay nothing, and nobody can promise you work.</T></p>
  </section>
);
