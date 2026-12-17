import Link from "next/link";
import { BRAND } from "@/lib/content";
import s from "./Home.module.css";

export default function LogoNotch() {
  return (
    <Link href="/" className={s.notch} aria-label={BRAND.name}>
      <span className={s.word}>
        {BRAND.name}
        <sup>®</sup>
      </span>
      <span className={s.tag}>{BRAND.tag}</span>
    </Link>
  );
}
