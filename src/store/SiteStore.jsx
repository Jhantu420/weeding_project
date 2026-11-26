import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { siteData } from "../data/siteData";

/* ==========================================================================
   ONE central store — plain React Context API (no Redux, no extra libraries).
   - Read:   const { data, weddingEvents, ... } = useSite();
   - Change: setData({ ... }), updateEvent(id, { ... })
   - RSVP is persisted in localStorage. Content (siteData.js) is not, so
     editing the file always wins.
   Fonts are centralized in src/index.css (see @theme there).
   ========================================================================== */

const STORAGE_KEY = "wedding_site_store_v1";
const SiteContext = createContext(null);
const PetalsContext = createContext([]);

const loadSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

export function SiteProvider({ children }) {
  const [saved] = useState(loadSaved);

  // Editable content (events, families, couple, media, ...)
  const [data, setDataState] = useState(siteData);

  // Visitor state (persisted)
  const [rsvpData, setRsvpData] = useState(saved.rsvpData || siteData.rsvpDefaults);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(saved.rsvpSubmitted || false);

  // UI state (not persisted)
  const [copiedVenue, setCopiedVenue] = useState(null);
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ rsvpData, rsvpSubmitted }));
    } catch {
      /* storage blocked — app still works in memory */
    }
  }, [rsvpData, rsvpSubmitted]);

  /* ---------- content actions ---------- */
  const setData = useCallback(
    (patch) =>
      setDataState((d) => ({ ...d, ...(typeof patch === "function" ? patch(d) : patch) })),
    []
  );
  const updateEvent = useCallback(
    (id, patch) =>
      setDataState((d) => ({
        ...d,
        events: d.events.map((e) => (e.id === id ? { ...e, ...patch } : e)),
      })),
    []
  );

  /* ---------- petal effects ---------- */
  const addPetals = useCallback(
    (list) => setPetals((prev) => [...prev.slice(-24), ...list]),
    []
  );

  const triggerPetalShower = useCallback(() => {
    const burst = Array.from({ length: 28 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      left: 10 + Math.random() * 80,
      duration: 3 + Math.random() * 2.5,
      size: 12 + Math.random() * 10,
      type: i % 3 === 0 ? "dhan" : i % 2 === 0 ? "marigold" : "rose",
    }));
    setPetals((prev) => [...prev.slice(-20), ...burst]);
  }, []);

  /* ---------- visitor actions ---------- */
  const copyTimer = useRef(null);
  const handleCopyAddress = useCallback((label, text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    setCopiedVenue(label);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedVenue(null), 2200);
  }, []);

  const handleRsvpSubmit = useCallback(
    (e) => {
      e?.preventDefault?.();
      if (!rsvpData.name.trim()) return;
      setRsvpSubmitted(true);
      triggerPetalShower();
    },
    [rsvpData, triggerPetalShower]
  );

  const value = useMemo(
    () => ({
      data,
      setData,
      updateEvent,
      weddingEvents: data.events,
      rsvpData,
      setRsvpData,
      rsvpSubmitted,
      handleRsvpSubmit,
      copiedVenue,
      handleCopyAddress,
      triggerPetalShower,
      addPetals,
    }),
    [
      data, setData, updateEvent, rsvpData, rsvpSubmitted, handleRsvpSubmit,
      copiedVenue, handleCopyAddress, triggerPetalShower, addPetals,
    ]
  );

  return (
    <SiteContext.Provider value={value}>
      <PetalsContext.Provider value={petals}>{children}</PetalsContext.Provider>
    </SiteContext.Provider>
  );
}

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
};

// Petals live in their own context so the ambient ticks only re-render the layout.
export const usePetals = () => useContext(PetalsContext);

// Countdown ticks inside the component that uses it (not in global state).
export function useCountdown() {
  const { data } = useSite();
  const target = new Date(data.wedding.dateISO).getTime();
  const calc = () => {
    const diff = Math.max(0, target - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [timeLeft, setTimeLeft] = useState(calc);
  useEffect(() => {
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return timeLeft;
}
