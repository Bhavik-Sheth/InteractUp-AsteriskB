"use client";

import { TOUR_EVENT } from "./IntroTour";
import s from "./IntroTour.module.css";

export default function TourButton() {
  return (
    <button type="button" className={s.tourBtn} onClick={() => window.dispatchEvent(new Event(TOUR_EVENT))}>
      ▶<span className={s.tourLabel}>&nbsp;Tour</span>
    </button>
  );
}
