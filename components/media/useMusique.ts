"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type Musique = ReturnType<typeof useMusique>;

/**
 * Musique de fond facultative. Elle se tait dès qu'une vidéo démarre et
 * reprend ensuite, et une seule vidéo peut jouer à la fois.
 */
export function useMusique(ref: RefObject<HTMLAudioElement | null>, disponible: boolean) {
  const [active, setActive] = useState(false);
  const [erreur, setErreur] = useState(false);
  const interrompue = useRef(false);

  function jouer() {
    const audio = ref.current;
    if (!audio) return;
    audio.volume = 0.45;
    interrompue.current = false;
    setErreur(false);
    setActive(true);
    audio.play().catch((e: DOMException) => {
      // AbortError : simplement mise en pause avant la fin du chargement.
      if (e.name === "AbortError") return;
      setActive(false);
      setErreur(true);
    });
  }

  function pause() {
    interrompue.current = false;
    setActive(false);
    ref.current?.pause();
  }

  useEffect(() => {
    const videoEnCours = () => [...document.querySelectorAll("video")].some((v) => !v.paused && !v.ended);

    function auDepart(e: Event) {
      if (!(e.target instanceof HTMLVideoElement)) return;
      for (const v of document.querySelectorAll("video")) if (v !== e.target) v.pause();
      const audio = ref.current;
      if (audio && !audio.paused) {
        interrompue.current = true;
        audio.pause();
      }
    }
    function aLArret(e: Event) {
      if (!(e.target instanceof HTMLVideoElement) || !interrompue.current || videoEnCours()) return;
      interrompue.current = false;
      ref.current?.play().catch(() => setActive(false));
    }
    // Téléphone verrouillé ou autre application : on ne joue pas dans le vide.
    function visibilite() {
      const audio = ref.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        interrompue.current = true;
        audio.pause();
      } else if (!document.hidden && interrompue.current && !videoEnCours()) {
        interrompue.current = false;
        audio.play().catch(() => setActive(false));
      }
    }

    document.addEventListener("play", auDepart, true);
    document.addEventListener("pause", aLArret, true);
    document.addEventListener("ended", aLArret, true);
    document.addEventListener("visibilitychange", visibilite);
    return () => {
      document.removeEventListener("play", auDepart, true);
      document.removeEventListener("pause", aLArret, true);
      document.removeEventListener("ended", aLArret, true);
      document.removeEventListener("visibilitychange", visibilite);
    };
  }, [ref]);

  return { disponible, active, erreur, jouer, pause };
}
