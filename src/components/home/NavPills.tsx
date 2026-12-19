import Link from "next/link";
import TourButton from "@/components/tour/TourButton";
import s from "./Home.module.css";

const PILLS = [
  { label: "Explore", href: "/misc" },
  { label: "Gallery", href: "/gallery" },
  { label: "Community", href: "/misc/circle-match" },
];

export default function NavPills() {
  return (
    <nav className={s.topbar} aria-label="Primary">
      {PILLS.map((p) => (
        <Link key={p.href} href={p.href} className={s.np}>
          {p.label}
        </Link>
      ))}
      <TourButton />
    </nav>
  );
}
