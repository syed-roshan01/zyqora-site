import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Hand } from 'lucide-react';
import { DateChip, TemplateBubble, TextBubble, WaPhone, WaTyping } from './WhatsAppUI';
import type { WaButton, WaHeader } from './WhatsAppUI';
import { COMPANY, WA_LINK, goTo } from './apiConfig';
import './api.css';

export type Mode = 'desktop' | 'api';

type Action =
  | { kind: 'quick'; label: string; next: string }
  | { kind: 'url'; label: string; href: string }
  | { kind: 'call'; label: string; href: string };

type FlowNode = { header?: WaHeader; body: string; footer?: string; buttons: Action[]; autoPick?: string };
type Flow = Record<string, FlowNode>;

const TEL = `tel:${COMPANY.phoneTel}`;
const HELP = `Chat with the Zyqora team on WhatsApp, or call us on ${COMPANY.phoneDisplay}.`;

/* ───────── Zyqora Desktop: no API, no per-message fees ───────── */
const DESKTOP: Flow = {
  start: {
    header: { kind: 'image', title: 'Zyqora Desktop', subtitle: 'No per-message fees', src: '/wa-header-desktop.jpg' },
    body: 'Hi 👋 Welcome to Zyqora!\nMessage unsaved numbers, automate replies and run chatbots from WhatsApp Web, with no per-message fees.',
    footer: 'Tap a button to explore',
    buttons: [
      { kind: 'url', label: 'Download free', href: '#download' },
      { kind: 'quick', label: 'How it works', next: 'how' },
      { kind: 'quick', label: 'See plans', next: 'plans' },
    ],
    autoPick: 'How it works',
  },
  how: {
    header: { kind: 'text', text: 'How it works' },
    body: '1. Download and install on Windows\n2. Scan the QR code to link WhatsApp\n3. Import contacts, pick a template and hit send',
    buttons: [
      { kind: 'quick', label: 'Is it safe?', next: 'safe' },
      { kind: 'quick', label: 'See plans', next: 'plans' },
      { kind: 'url', label: 'See features', href: '#features' },
    ],
    autoPick: 'Is it safe?',
  },
  safe: {
    header: { kind: 'text', text: 'Built with safety in mind' },
    body: "Trust Builder warms up new accounts and smart sending patterns help reduce ban risk. We always recommend following WhatsApp's terms.",
    buttons: [
      { kind: 'quick', label: 'See plans', next: 'plans' },
      { kind: 'quick', label: 'Talk to a human', next: 'human' },
      { kind: 'url', label: 'Download free', href: '#download' },
    ],
    autoPick: 'See plans',
  },
  plans: {
    header: { kind: 'text', text: 'Simple, affordable plans' },
    body: 'Yearly plans that scale with the number of WhatsApp devices you run. Pick the one that fits your team.',
    buttons: [
      { kind: 'url', label: 'View pricing', href: '#pricing' },
      { kind: 'quick', label: 'Talk to a human', next: 'human' },
      { kind: 'quick', label: 'How it works', next: 'how' },
    ],
    autoPick: 'Talk to a human',
  },
  human: {
    header: { kind: 'text', text: "We're here to help" },
    body: HELP,
    buttons: [
      { kind: 'url', label: 'Chat on WhatsApp', href: WA_LINK },
      { kind: 'call', label: 'Call us', href: TEL },
      { kind: 'quick', label: 'Start over', next: 'start' },
    ],
  },
};

/* ───────── Official WhatsApp Business API ───────── */
const API: Flow = {
  start: {
    header: { kind: 'image', title: 'Official WhatsApp API', subtitle: 'Approved Meta Tech Provider', src: '/wa-header-api.jpg' },
    body: 'Hi 👋 Zyqora is an approved Meta Tech Provider.\nConnect with Facebook sign-in, send Meta-approved templates and run campaigns on the official API.',
    footer: 'Tap a button to explore',
    buttons: [
      { kind: 'url', label: 'Explore the API', href: '#official-api' },
      { kind: 'quick', label: 'How do I connect?', next: 'connect' },
      { kind: 'quick', label: 'Who pays Meta?', next: 'pays' },
    ],
    autoPick: 'How do I connect?',
  },
  connect: {
    header: { kind: 'text', text: 'Three ways to connect' },
    body: '• Sign in with Facebook, no developer account needed\n• Connect a number already on the WhatsApp Business app\n• Add multiple numbers under one account',
    buttons: [
      { kind: 'url', label: 'See how it works', href: '#api-how' },
      { kind: 'quick', label: 'Message templates', next: 'tpl' },
      { kind: 'quick', label: 'Who pays Meta?', next: 'pays' },
    ],
    autoPick: 'Message templates',
  },
  tpl: {
    header: { kind: 'text', text: 'Template messages' },
    body: 'Create templates with headers, footers and buttons, and track Meta approval for each one.',
    buttons: [
      { kind: 'url', label: 'See template types', href: '#api-templates' },
      { kind: 'quick', label: 'Who pays Meta?', next: 'pays' },
      { kind: 'quick', label: 'What do I need?', next: 'need' },
    ],
    autoPick: 'Who pays Meta?',
  },
  pays: {
    header: { kind: 'text', text: 'Who pays Meta?' },
    body: 'You do. Meta bills conversation fees directly to your own payment method in WhatsApp Manager. Zyqora does not hold that money.',
    buttons: [
      { kind: 'url', label: 'Billing details', href: '#api-billing' },
      { kind: 'quick', label: 'What do I need?', next: 'need' },
      { kind: 'quick', label: 'Talk to us', next: 'talk' },
    ],
    autoPick: 'What do I need?',
  },
  need: {
    header: { kind: 'text', text: 'Before you start' },
    body: 'A payment method in WhatsApp Manager, approved templates for business-started messages, and the 24-hour reply window.',
    buttons: [
      { kind: 'url', label: 'Read the FAQ', href: '#api-faq' },
      { kind: 'quick', label: 'Talk to us', next: 'talk' },
      { kind: 'quick', label: 'Start over', next: 'start' },
    ],
    autoPick: 'Talk to us',
  },
  talk: {
    header: { kind: 'text', text: "Let's get you connected" },
    body: HELP,
    buttons: [
      { kind: 'url', label: 'Chat on WhatsApp', href: WA_LINK },
      { kind: 'call', label: 'Call us', href: TEL },
      { kind: 'quick', label: 'Start over', next: 'start' },
    ],
  },
};

const FLOWS: Record<Mode, Flow> = { desktop: DESKTOP, api: API };

type Msg = { id: number; from: 'biz' | 'user'; node?: string; label?: string };

const AUTO_GAP = 2600; // pause before the demo "taps" a button
const IDLE_RESET = 25000; // after a visitor stops interacting, the demo restarts

function timeFor(i: number) {
  return `10:${String(2 + Math.floor(i / 2)).padStart(2, '0')}`;
}

export default function InteractivePhone({ mode, onInteract, onCycleEnd }: { mode: Mode; onInteract?: () => void; onCycleEnd?: () => void }) {
  const flow = FLOWS[mode];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [pressed, setPressed] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [manual, setManual] = useState(false);
  const timers = useRef<number[]>([]);
  const ids = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const cbs = useRef({ onInteract, onCycleEnd });
  cbs.current = { onInteract, onCycleEnd };
  const reduce = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const bizSay = useCallback((node: string, after?: () => void) => {
    setTyping(true);
    later(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: ++ids.current, from: 'biz', node }]);
      after?.();
    }, 1000);
  }, [later]);

  /** Scripted demo: waits, "taps" the node's autoPick button, bot replies, repeat. Restarts at the end. */
  const play = useCallback(
    (nodeId: string) => {
      const node = flow[nodeId];
      if (!node.autoPick || reduce.current) {
        if (!reduce.current) later(() => { cbs.current.onCycleEnd?.(); restart(); }, 6500);
        return;
      }
      const btn = node.buttons.find((b) => b.label === node.autoPick);
      if (!btn || btn.kind !== 'quick') return;
      later(() => setPressed(`${nodeId}:${btn.label}`), AUTO_GAP);
      later(() => {
        setPressed(null);
        setMsgs((m) => [...m, { id: ++ids.current, from: 'user', label: btn.label }]);
        bizSay(btn.next, () => play(btn.next));
      }, AUTO_GAP + 650);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flow, later, bizSay],
  );

  const restart = useCallback(() => {
    clear();
    setManual(false);
    setPressed(null);
    setMsgs([]);
    bizSay('start', () => play('start'));
  }, [clear, bizSay, play]);

  // (re)start whenever the offer being shown changes
  useEffect(() => {
    restart();
    return clear;
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // keep the newest message in view
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  /** A real tap by the visitor: stops the demo, then works like a real WhatsApp button. */
  const press = (nodeId: string, b: WaButton) => {
    clear();
    setTyping(false);
    setManual(true);
    cbs.current.onInteract?.();
    const action = flow[nodeId].buttons.find((x) => x.label === b.label);
    if (!action) return;

    if (action.kind === 'quick') {
      setMsgs((m) => [...m, { id: ++ids.current, from: 'user', label: action.label }]);
      bizSay(action.next);
    } else if (action.kind === 'url') {
      setToast(`Opening ${action.href.startsWith('#') ? 'zyqora.in' : 'WhatsApp'}…`);
      later(() => {
        if (action.href.startsWith('#')) goTo(action.href);
        else window.open(action.href, '_blank', 'noopener,noreferrer');
      }, 650);
      later(() => setToast(null), 2200);
    } else {
      setToast(`Calling ${COMPANY.phoneDisplay}…`);
      later(() => { window.location.href = action.href; }, 650);
      later(() => setToast(null), 2200);
    }
    later(restart, IDLE_RESET); // go back to the automatic demo if the visitor leaves it alone
  };

  return (
    <div className="relative">
      <WaPhone height={440} bodyRef={bodyRef}>
        <DateChip>Today</DateChip>
        {msgs.map((m, i) => {
          if (m.from === 'user') {
            return (
              <TextBubble key={m.id} outgoing ticks={3} time={timeFor(i)} className="zq-pop mt-1">
                {m.label}
              </TextBubble>
            );
          }
          const node = flow[m.node as string];
          if (!node) return null; // message from the other offer's flow (mode just switched)
          const buttons: WaButton[] = node.buttons.map((b) => ({
            kind: b.kind,
            label: b.label,
            pressed: pressed === `${m.node}:${b.label}`,
          }));
          return (
            <TemplateBubble
              key={m.id}
              className="zq-pop"
              header={node.header}
              body={node.body}
              footer={node.footer}
              buttons={buttons}
              time={timeFor(i)}
              onPress={(b) => press(m.node as string, b)}
            />
          );
        })}
        {typing && <WaTyping className="zq-pop" />}
      </WaPhone>

      {toast && (
        <div className="zq-pop pointer-events-none absolute inset-x-0 bottom-20 z-30 flex justify-center">
          <span className="flex items-center gap-2 rounded-full bg-black/85 px-4 py-2 text-xs font-medium text-white shadow-xl ring-1 ring-cyan-400/40 backdrop-blur">
            <ExternalLink className="h-3.5 w-3.5 text-cyan-300" /> {toast}
          </span>
        </div>
      )}

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-500">
        <Hand className={`h-3.5 w-3.5 text-cyan-300 ${manual ? '' : 'animate-pulse'}`} />
        {manual ? 'You’re in control. It’ll replay on its own if you leave.' : 'Tap any button to try it. This is a live demo.'}
      </p>
    </div>
  );
}
