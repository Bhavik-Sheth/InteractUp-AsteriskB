import TopBar from "@/components/home/TopBar";
import Hero from "@/components/home/Hero";
import { Tracks, Comps, Proms } from "@/components/home/Panels";
import { Kpi, Watch } from "@/components/home/Side";
import s from "@/components/home/Home.module.css";

export default function Home() {
  return (
    <div className={s.page}>
      <div className={s.top}><TopBar /></div>
      <div className={`eyebrow-accent ${s.eyebrow}`}>
        <span className={s.dot} aria-hidden="true" />
        Stacked cards layout
      </div>
      <div className={s.hero}><Hero /></div>
      <div className={s.tracks}><Tracks /></div>
      <div className={s.comps}><Comps /></div>
      <div className={s.proms}><Proms /></div>
      <div className={s.kpi}><Kpi /></div>
      <div className={s.watch}><Watch /></div>
    </div>
  );
}
