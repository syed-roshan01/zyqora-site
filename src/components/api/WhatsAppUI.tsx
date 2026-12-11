import type { ReactNode, RefObject } from 'react';
import { ArrowLeft, Camera, Check, CheckCheck, CornerUpLeft, Copy, ExternalLink, Mic, MoreVertical, Paperclip, Phone, Smile, Video } from 'lucide-react';

/**
 * WhatsApp-faithful UI pieces (dark theme): chat shell, template bubble with header / body / footer,
 * and the separate full-width template buttons WhatsApp renders under the bubble.
 */

export type WaButton = { kind: 'quick' | 'url' | 'call' | 'copy'; label: string; pressed?: boolean };
export type WaHeader = { kind: 'image'; title: string; subtitle?: string; src?: string } | { kind: 'text'; text: string };

export function Ticks({ level }: { level: 0 | 1 | 2 | 3 }) {
  if (level === 0) return null;
  if (level === 1) return <Check className="h-3.5 w-3.5 text-[#8696a0]" />;
  if (level === 2) return <CheckCheck className="h-3.5 w-3.5 text-[#8696a0]" />;
  return <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />;
}

const BTN_ICON = { quick: CornerUpLeft, url: ExternalLink, call: Phone, copy: Copy } as const;

export function TemplateButtons({ buttons, onPress }: { buttons: WaButton[]; onPress?: (b: WaButton) => void }) {
  return (
    <div className="mt-[3px] flex flex-col gap-[3px]">
      {buttons.map((b) => {
        const Icon = BTN_ICON[b.kind];
        const cls = `relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg px-3 py-[9px] text-[13px] font-medium text-[#53bdeb] transition-all duration-200 ${
          b.pressed ? 'zq-tap scale-[0.97] bg-[#2a3942]' : 'bg-[#202c33]'
        }`;
        const inner = (
          <>
            <Icon className="h-4 w-4" strokeWidth={2.2} />
            {b.label}
          </>
        );
        return onPress ? (
          <button
            key={b.label}
            type="button"
            onClick={() => onPress(b)}
            className={`${cls} cursor-pointer hover:bg-[#2a3942] active:scale-[0.97]`}
          >
            {inner}
          </button>
        ) : (
          <div key={b.label} className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export function TemplateBubble({
  header,
  body,
  footer,
  buttons,
  time = '10:02',
  ticks = 0,
  outgoing = false,
  onPress,
  className = '',
}: {
  header?: WaHeader;
  body: ReactNode;
  footer?: string;
  buttons?: WaButton[];
  time?: string;
  ticks?: 0 | 1 | 2 | 3;
  outgoing?: boolean;
  onPress?: (b: WaButton) => void;
  className?: string;
}) {
  return (
    <div className={`w-[88%] ${outgoing ? 'self-end' : 'self-start'} ${className}`}>
      <div className={`rounded-lg p-[3px] shadow-sm ${outgoing ? 'rounded-tr-none bg-[#005c4b]' : 'rounded-tl-none bg-[#202c33]'}`}>
        {header?.kind === 'image' && (
          <div className="relative mb-1 overflow-hidden rounded-md bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600" style={{ aspectRatio: "1000 / 525" }}>
            {header.src ? (
              <img src={header.src} alt={header.title} width={1000} height={525} loading="eager" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-end p-3">
                <p className="text-[17px] font-extrabold leading-tight text-white drop-shadow">{header.title}</p>
              </div>
            )}
          </div>
        )}
        <div className="px-[6px] pb-[3px] pt-[2px] text-[13.5px] leading-[1.35] text-[#e9edef]">
          {header?.kind === 'text' && <p className="mb-1 text-[14.5px] font-bold">{header.text}</p>}
          <div className="whitespace-pre-line">{body}</div>
          {footer && <p className="mt-1.5 text-[11.5px] text-[#8696a0]">{footer}</p>}
          <div className="-mb-0.5 mt-0.5 flex items-center justify-end gap-1 text-[10.5px] text-[#8696a0]">
            {time}
            {outgoing && <Ticks level={ticks || 3} />}
          </div>
        </div>
      </div>
      {buttons && buttons.length > 0 && <TemplateButtons buttons={buttons} onPress={onPress} />}
    </div>
  );
}

/** Plain text bubble (free-form messages inside the 24-hour window) */
export function TextBubble({ children, outgoing = false, time = '10:03', ticks = 3, className = '' }: { children: ReactNode; outgoing?: boolean; time?: string; ticks?: 0 | 1 | 2 | 3; className?: string }) {
  return (
    <div
      className={`max-w-[78%] rounded-lg px-2.5 pb-1 pt-1.5 text-[13.5px] leading-[1.35] text-[#e9edef] shadow-sm ${
        outgoing ? 'self-end rounded-tr-none bg-[#005c4b]' : 'self-start rounded-tl-none bg-[#202c33]'
      } ${className}`}
    >
      {children}
      <span className="ml-2 inline-flex translate-y-[3px] items-center gap-1 text-[10.5px] text-[#8696a0]">
        {time}
        {outgoing && <Ticks level={ticks} />}
      </span>
    </div>
  );
}

export function WaTyping({ className = '' }: { className?: string }) {
  return (
    <div className={`zq-typing self-start rounded-lg rounded-tl-none bg-[#202c33] px-3 py-3 ${className}`}>
      <span /><span /><span />
    </div>
  );
}

export function DateChip({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto rounded-md bg-[#182229] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-[#8696a0] shadow">{children}</div>
  );
}

/** Phone chrome: WhatsApp chat header, wallpaper and input bar */
export function WaPhone({ name = 'Zyqora', children, height = 420, className = '', bodyRef }: { name?: string; children: ReactNode; height?: number; className?: string; bodyRef?: RefObject<HTMLDivElement> }) {
  return (
    <div className={`relative overflow-hidden rounded-[2.1rem] bg-[#0b141a] ${className}`}>
      <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
      {/* header */}
      <div className="relative z-10 flex items-center gap-2 bg-[#202c33] px-3 pb-2.5 pt-9">
        <ArrowLeft className="h-5 w-5 text-[#aebac1]" />
        <img src="/android-chrome-192x192.png" alt="Zyqora" width={36} height={36} draggable={false} className="h-9 w-9 shrink-0 rounded-full bg-[#0b1020] object-cover ring-1 ring-white/10" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium leading-tight text-[#e9edef]">{name}</p>
          <p className="text-[11.5px] leading-tight text-[#8696a0]">Business account</p>
        </div>
        <Video className="h-5 w-5 text-[#aebac1]" />
        <Phone className="h-[18px] w-[18px] text-[#aebac1]" />
        <MoreVertical className="h-5 w-5 text-[#aebac1]" />
      </div>
      {/* wallpaper + messages (scrollable) */}
      <div
        ref={bodyRef}
        className="zq-noscroll relative overflow-y-auto overflow-x-hidden px-2.5 pb-2 pt-3"
        style={{
          height,
          backgroundColor: '#0b141a',
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1.2px), radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1.2px)',
          backgroundSize: '22px 22px, 22px 22px',
          backgroundPosition: '0 0, 11px 11px',
          scrollBehavior: 'smooth',
        }}
      >
        <div className="flex min-h-full flex-col justify-end gap-[5px]">{children}</div>
      </div>
      {/* input bar */}
      <div className="relative z-10 flex items-center gap-2 bg-[#0b141a] px-2 pb-3 pt-1.5">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-[#202c33] px-3 py-2 text-[#8696a0]">
          <Smile className="h-5 w-5" />
          <span className="flex-1 text-[14px]">Message</span>
          <Paperclip className="h-[18px] w-[18px]" />
          <Camera className="h-[18px] w-[18px]" />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00a884]">
          <Mic className="h-5 w-5 text-[#0b141a]" />
        </div>
      </div>
    </div>
  );
}
