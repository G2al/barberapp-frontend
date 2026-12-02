"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import { Check, ChevronDown, MapPin, MessageCircle, Sun, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";

const SALON_NAME = "Ciro Expo Parrucchieri";
const SALON_ADDRESS = "Via Colonne, 9A, 80017 Melito di Napoli NA";
const WHATSAPP_NUMBER = "393405082449";

const SERVICES = [
  "Piega",
  "Taglio e piega",
  "Colore",
  "Meches / Balayage",
  "Trattamento ristrutturante",
  "Acconciatura per cerimonia",
  "Altro (lo scrivo nel messaggio)",
];

const SLOTS = [
  { value: "Mattina", icon: Sun },
  { value: "Pomeriggio", icon: Sunset },
] as const;

type Errors = Partial<Record<"name" | "surname" | "message", string>>;

const todayIso = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

const readableDate = (iso: string) =>
  new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${iso}T12:00:00`));

export function buildWhatsappMessage(values: { name: string; surname: string; service: string; date: string; slot: string; time: string; message: string }) {
  const details = [
    values.service && `• Servizio: ${values.service}`,
    values.date && `• Giorno: ${readableDate(values.date)}`,
    values.slot && `• Fascia: ${values.slot}`,
    values.time && `• Orario preferito: ${values.time}`,
  ].filter(Boolean);

  return [
    `Ciao ${SALON_NAME}, sono ${values.name.trim()} ${values.surname.trim()}.`,
    "Vorrei prenotare un appuntamento, c'è disponibilità?",
    details.length ? `\n${details.join("\n")}` : "",
    `\n${values.message.trim()}`,
  ].filter(Boolean).join("\n");
}

const fieldClass =
  "min-h-12 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 text-[15px] text-white placeholder:text-zinc-500 outline-none transition focus:border-brand-blue/70 focus:bg-white/[.06] focus:ring-2 focus:ring-brand-blue/25 [color-scheme:dark]";

const formVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: .055, delayChildren: .3 } } };
const itemVariants: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: .4, ease: [.22, 1, .36, 1] } } };

// iOS Safari gives date/time inputs an intrinsic min-width and centred text: reset both so they fit the card.
// A fixed height + matching line-height keeps the value vertically centred (iOS otherwise pins it to the top).
const nativePickerClass = "block h-12 min-w-0 max-w-full appearance-none py-0 text-left leading-[3rem] [-webkit-appearance:none] [&::-webkit-date-and-time-value]:m-0 [&::-webkit-date-and-time-value]:min-h-0 [&::-webkit-date-and-time-value]:text-left [&::-webkit-date-and-time-value]:leading-[3rem] [&::-webkit-datetime-edit]:p-0 [&::-webkit-datetime-edit]:leading-[3rem]";

export function WomenRequestPage() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [attempt, setAttempt] = useState(0);
  const [sent, setSent] = useState(0);
  const reduceMotion = useReducedMotion();
  const ready = !!(name.trim() && surname.trim() && message.trim());

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = "Inserisci il tuo nome";
    if (!surname.trim()) next.surname = "Inserisci il tuo cognome";
    if (!message.trim()) next.message = "Scrivi un breve messaggio";
    setErrors(next);
    if (Object.keys(next).length) { setAttempt((count) => count + 1); return; }
    setSent((count) => count + 1);

    const text = buildWhatsappMessage({ name, surname, service, date, slot, time, message });
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  };

  return (
    <MotionConfig reducedMotion="user">
    <main className="relative isolate min-h-dvh overflow-x-clip text-zinc-100">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 h-lvh bg-[#0b0b0a] bg-[url('/ciro-expo-women-background.jpg')] bg-cover bg-[center_30%] bg-no-repeat" />
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-lvh bg-gradient-to-b from-black/45 via-black/55 to-black/80" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(31,139,255,.18),transparent_65%)]" />

      <div className="mx-auto flex w-full max-w-md flex-col px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))]">
        <motion.div initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, ease: [.22, 1, .36, 1] }} className="relative mx-auto mb-5 size-32">
          {!reduceMotion && <motion.span aria-hidden className="absolute inset-2 -z-10 rounded-full bg-brand-blue/30 blur-2xl" animate={{ opacity: [.35, .75, .35], scale: [.9, 1.08, .9] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />}
          <Image src="/ciro-expo-women-logo.png" alt={SALON_NAME} fill sizes="128px" className="object-contain" priority />
        </motion.div>

        <motion.section initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .15, ease: [.22, 1, .36, 1] }} className="rounded-[2rem] border border-white/10 bg-zinc-950/90 p-6 shadow-2xl backdrop-blur-sm">
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-brand-blue">{SALON_NAME}</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Prenota il tuo appuntamento</h1>
            <p className="mb-7 mt-2 text-sm leading-6 text-zinc-400">Inserisci i tuoi dati: ti risponderemo su WhatsApp per confermare giorno e orario.</p>
          </header>

          <motion.form onSubmit={submit} noValidate className="space-y-5" variants={formVariants} initial="hidden" animate="show">
            <motion.p variants={itemVariants} className="text-xs text-zinc-500"><span className="text-brand-blue">*</span> Campi obbligatori</motion.p>
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
              <Field label="Nome" required error={errors.name} shake={attempt}>
                <input className={cn(fieldClass, errors.name && "border-red-400/60")} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Maria" aria-invalid={!!errors.name} />
              </Field>
              <Field label="Cognome" required error={errors.surname} shake={attempt}>
                <input className={cn(fieldClass, errors.surname && "border-red-400/60")} value={surname} onChange={(e) => setSurname(e.target.value)} autoComplete="family-name" placeholder="Rossi" aria-invalid={!!errors.surname} />
              </Field>
            </motion.div>

            <motion.div variants={itemVariants}><Field label="Messaggio" required error={errors.message} shake={attempt}>
              <textarea rows={4} className={cn(fieldClass, "resize-none py-3 leading-6", errors.message && "border-red-400/60")} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Es. capelli lunghi, vorrei ravvivare il colore…" aria-invalid={!!errors.message} />
            </Field></motion.div>

            <motion.div variants={itemVariants} className="pt-2">
              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-zinc-400">Preferenze facoltative</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <p className="mt-2 text-center text-xs text-zinc-500">Se vuoi, indicaci già servizio, giorno e orario.</p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <span id="service-label" className="mb-2 block text-sm font-medium text-zinc-300">Servizio<Optional /></span>
              <ServiceSelect value={service} onChange={setService} />
            </motion.div>

            <motion.div variants={itemVariants}><Field label="Giorno" optional>
              <input type="date" min={todayIso()} className={cn(fieldClass, nativePickerClass, !date && "text-zinc-500")} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field></motion.div>

            <motion.div variants={itemVariants}>
              <span className="mb-2 block text-sm font-medium text-zinc-300">Fascia oraria<Optional /></span>
              <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Fascia oraria">
                {SLOTS.map(({ value, icon: Icon }) => {
                  const active = slot === value;
                  return (
                    <button key={value} type="button" role="radio" aria-checked={active} onClick={() => setSlot(active ? "" : value)}
                      className={cn("relative flex min-h-12 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors", active ? "border-brand-blue/70 text-white" : "border-white/10 bg-white/[.04] text-zinc-400 hover:text-white")}>
                      {active && <motion.span layoutId="slot-highlight" aria-hidden className="absolute inset-0 rounded-xl bg-brand-blue/15" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                      <Icon className={cn("relative size-4", active && "text-brand-blue")} /><span className="relative">{value}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}><Field label="Orario preferito" optional>
              <input type="time" className={cn(fieldClass, nativePickerClass, !time && "text-zinc-500")} value={time} onChange={(e) => setTime(e.target.value)} />
            </Field></motion.div>

            <motion.div variants={itemVariants} className="relative">
              {ready && !reduceMotion && <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#25D366]" initial={{ opacity: .6, scale: 1 }} animate={{ opacity: 0, scale: 1.12 }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1, ease: "easeOut" }} />}
              <motion.button type="submit" whileTap={{ scale: .97 }} animate={{ opacity: ready ? 1 : .55, filter: ready ? "saturate(1)" : "saturate(.5)" }} transition={{ duration: .35 }}
                className="relative flex min-h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#25D366] px-4 font-semibold text-zinc-950 shadow-[0_12px_35px_rgba(37,211,102,.18)] hover:brightness-105">
                {ready && !reduceMotion && <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent" initial={{ x: "-150%" }} animate={{ x: "400%" }} transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }} />}
                <motion.span key={sent} className="relative" animate={sent ? { y: [0, -7, 0, -3, 0], rotate: [0, -12, 8, 0] } : {}} transition={{ duration: .55 }}><MessageCircle className="size-5" /></motion.span>
                <span className="relative">Invia su WhatsApp</span>
              </motion.button>
            </motion.div>
            <motion.p variants={itemVariants} className="text-center text-xs leading-5 text-zinc-500">Si aprirà WhatsApp con il messaggio già pronto: ti basterà premere invia.</motion.p>
          </motion.form>
        </motion.section>

        <motion.a initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .9 }} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SALON_ADDRESS)}`} target="_blank" rel="noreferrer"
          className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 text-sm text-zinc-400 transition hover:text-white">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue"><MapPin className="size-4" /></span>
          <span className="min-w-0 flex-1">{SALON_ADDRESS}</span>
        </motion.a>
      </div>
    </main>
    </MotionConfig>
  );
}

function ServiceSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, [open]);

  const pick = (item: string) => { onChange(item === value ? "" : item); setOpen(false); };

  return (
    <div ref={rootRef} className="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-labelledby="service-label" onClick={() => setOpen((current) => !current)}
        className={cn(fieldClass, "flex items-center justify-between gap-3 text-left", open && "border-brand-blue/70 ring-2 ring-brand-blue/25")}>
        <span className={cn("truncate", !value && "text-zinc-500")}>{value || "Scegli un servizio"}</span>
        <ChevronDown className={cn("size-4 shrink-0 text-zinc-400 transition-transform", open && "rotate-180 text-brand-blue")} />
      </button>
      {open && (
        <ul role="listbox" aria-labelledby="service-label" className="absolute inset-x-0 top-[calc(100%+.5rem)] z-20 max-h-72 overflow-y-auto rounded-2xl border border-white/10 bg-zinc-900/95 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,.6)] backdrop-blur-md">
          {SERVICES.map((item) => {
            const selected = item === value;
            return (
              <li key={item} role="option" aria-selected={selected}>
                <button type="button" onClick={() => pick(item)}
                  className={cn("flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-left text-[15px] transition", selected ? "bg-brand-blue/15 text-white" : "text-zinc-300 hover:bg-white/[.06] hover:text-white")}>
                  <span>{item}</span>
                  {selected && <Check className="size-4 shrink-0 text-brand-blue" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Optional() {
  return <span className="ml-1.5 text-xs font-normal text-zinc-500">(facoltativo)</span>;
}

function Field({ label, required, optional, error, shake = 0, children }: { label: string; required?: boolean; optional?: boolean; error?: string; shake?: number; children: React.ReactNode }) {
  return (
    <motion.label key={error ? `err-${shake}` : "ok"} className="block" animate={error ? { x: [0, -7, 7, -5, 5, -2, 0] } : { x: 0 }} transition={{ duration: .45 }}>
      <span className="mb-2 block text-sm font-medium text-zinc-300">{label}{required && <span className="text-brand-blue"> *</span>}{optional && <Optional />}</span>
      {children}
      <AnimatePresence initial={false}>
        {error && <motion.span key="error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="mt-1.5 block text-xs text-red-400">{error}</motion.span>}
      </AnimatePresence>
    </motion.label>
  );
}
