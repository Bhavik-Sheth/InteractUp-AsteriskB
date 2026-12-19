import LogoNotch from "@/components/home/LogoNotch";
import NavPills from "@/components/home/NavPills";
import HomeMain from "@/components/home/HomeMain";
import FooterStrip from "@/components/home/FooterStrip";
import WatchDial from "@/components/watch/WatchDial";
import IntroTour from "@/components/tour/IntroTour";
import s from "@/components/home/Home.module.css";

export default function Home() {
  return (
    <>
      <NavPills />
      <LogoNotch />
      <div className={s.watch} data-tour="watch">
        <WatchDial />
      </div>
      <HomeMain />
      <FooterStrip />
      <IntroTour />
    </>
  );
}
