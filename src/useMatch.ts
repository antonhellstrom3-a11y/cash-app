// Logiken: allt appen kommer ihåg och alla regler.
import { useEffect, useState } from 'react';
import { HOUR, slot, countdown } from './time';

// Alla lägen som appen kan vara i.
export type Screen = 'match' | 'propose' | 'counter' | 'booked' | 'ringing' | 'call' | 'done' | 'over';

// Exempeltider (timmar från nu).
const firstSlots = () => [2, 5, 20, 26, 30].map(slot);

export function useMatch() {
  const [screen, setScreen] = useState<Screen>('match');       // skärmen som visas
  const [deadline, setDeadline] = useState(() => slot(48).getTime()); // när matchningen dör
  const [now, setNow] = useState(Date.now());                   // klockan just nu
  const [slots, setSlots] = useState(firstSlots);               // tider att välja på
  const [picked, setPicked] = useState<Date[]>([]);             // tider man valt
  const [booked, setBooked] = useState<Date | null>(null);      // godkänd samtalstid
  const [message, setMessage] = useState('');                   // det enda meddelandet
  const [messageSent, setMessageSent] = useState(false);        // är det redan skickat?
  const [rebooked, setRebooked] = useState(false);              // har man bokat om?
  const [date, setDate] = useState('');                         // förslaget på dejt
  const [reason, setReason] = useState('');                     // varför matchningen tog slut

  // Uppdaterar klockan varje sekund.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id); // stänger av timern när appen stängs
  }, []);

  // Avslutar matchningen och sparar orsaken.
  const end = (why: string) => { setReason(why); setScreen('over'); };

  // Regel: ingen bokad tid inom 48 timmar betyder att matchningen försvinner.
  useEffect(() => {
    if (!booked && now >= deadline && screen !== 'over') end('48 timmar gick utan en bokad tid.');
  }, [now]);

  // Markerar eller avmarkerar en tid (högst tre).
  const toggle = (d: Date) =>
    setPicked(p => p.includes(d) ? p.filter(x => x !== d) : p.length < 3 ? [...p, d] : p);

  // Skickar tidsförslagen till Sam.
  const send = () => { if (message) setMessageSent(true); setScreen('counter'); };

  // Demo: Sam svarar med andra tider.
  const counter = () => { setSlots([3, 22, 28].map(slot)); setPicked([]); setScreen('propose'); };

  // Båda har godkänt en tid.
  const book = (d: Date) => { setBooked(d); setScreen('booked'); };

  // Bokar om, vilket bara går en gång.
  const rebook = () => { setRebooked(true); setBooked(null); setPicked([]); setScreen('propose'); };

  // Börjar om från början.
  const reset = () => {
    setDeadline(slot(48).getTime()); setSlots(firstSlots()); setPicked([]); setBooked(null);
    setMessage(''); setMessageSent(false); setRebooked(false); setDate(''); setScreen('match');
  };

  const left = Math.max(0, deadline - now); // tid kvar
  // Omboka går om man inte redan gjort det, har tid kvar och det är minst 1 timme till samtalet.
  const canRebook = !rebooked && left > 0 && !!booked && booked.getTime() - now >= HOUR;

  // Det som skärmarna får använda.
  return {
    screen, setScreen, clock: countdown(left), slots, picked, booked, message, setMessage,
    messageSent, date, setDate, reason, canRebook, end, toggle, send, counter, book, rebook, reset,
  };
}

// Typen som skärmarna tar emot.
export type Match = ReturnType<typeof useMatch>;
