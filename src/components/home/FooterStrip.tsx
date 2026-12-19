import Link from "next/link";
import s from "./Home.module.css";

export default function FooterStrip() {
  return (
    <div className={s.footer}>
      <Link href="/misc">
        <span className={s.lime}>01 /</span> EXPLORE
      </Link>
      <Link href="/misc/circle-match">
        <span className={s.lime}>02 /</span> CONNECT
      </Link>
      <Link href="/misc/startup-launch">
        <span className={s.lime}>03 /</span> CREATE
      </Link>
    </div>
  );
}
