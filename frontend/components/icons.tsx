import type { ReactNode, SVGProps } from "react";

/**
 * Inline SVG icon set. The Lacspace handbook ships no icon package, and the
 * brief forbids adding another library, so icons live here as tiny components.
 * All are decorative (aria-hidden) — pair them with visible or sr-only text.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 18, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}
function Fill({ size = 18, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

export const PinIcon = (p: IconProps) => <Svg {...p}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Svg>;
export const ClockIcon = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>;
export const PhoneIcon = (p: IconProps) => <Svg {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.05 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" /></Svg>;
export const MailIcon = (p: IconProps) => <Svg {...p}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></Svg>;
export const GlobeIcon = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></Svg>;
export const UserIcon = (p: IconProps) => <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></Svg>;
export const UserPlusIcon = (p: IconProps) => <Svg {...p}><circle cx="9" cy="8" r="4" /><path d="M2 21c0-3.6 3.1-6 7-6M19 8v6M16 11h6" /></Svg>;
export const LoginIcon = (p: IconProps) => <Svg {...p}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></Svg>;
export const ArrowRightIcon = (p: IconProps) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const PlusIcon = (p: IconProps) => <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>;
export const MenuIcon = (p: IconProps) => <Svg {...p}><path d="M3 6h18M3 12h18M3 18h18" /></Svg>;
export const CloseIcon = (p: IconProps) => <Svg {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>;
export const SendIcon = (p: IconProps) => <Svg {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" /></Svg>;
export const CheckIcon = (p: IconProps) => <Svg {...p}><path d="M5 12.5 10 17.5 19 7.5" /></Svg>;
export const ScooterIcon = (p: IconProps) => <Svg {...p}><circle cx="5.5" cy="17" r="3" /><circle cx="18.5" cy="17" r="3" /><path d="M8.5 17H14l2-8h-4M12 9l-1.5-3H8M16 9h2.5" /></Svg>;
export const PackageSearchIcon = (p: IconProps) => <Svg {...p}><path d="M21 10.5V8l-8-4.5L5 8v8l8 4.5" /><path d="M5 8l8 4.5L21 8M13 12.5V21" /><circle cx="18" cy="17" r="2.6" /><path d="m20 19 2 2" /></Svg>;

/* Service / stat glyphs — slightly heavier stroke to read inside the yellow discs */
export const CubeIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" /><path d="m3 8 9 5 9-5M12 13v8" /></Svg>;
export const PickupIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M3 18h4l3 2 6-2c1.5-.4 2.5-1.8 2-3s-2-1.8-3-1.5L13 14" /><path d="M7 14v4" /><rect x="8" y="3" width="8" height="7" rx="1" /><path d="M12 3v3M8 6h8" /></Svg>;
export const DocumentIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2" /></Svg>;
export const PeopleIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><circle cx="12" cy="7" r="3.2" /><circle cx="5" cy="10" r="2.4" /><circle cx="19" cy="10" r="2.4" /><path d="M6.5 20v-2.5A4.5 4.5 0 0 1 11 13h2a4.5 4.5 0 0 1 4.5 4.5V20zM1.5 19v-1.5A3 3 0 0 1 4.5 14.5M22.5 19v-1.5a3 3 0 0 0-3-3" /></Svg>;
export const BuildingIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M4 21V9l8-5 8 5v12M2 21h20" /><path d="M8 21v-5h8v5M8 12h2M14 12h2M11 7h2" /></Svg>;
export const HandshakeIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2L15 11M3 8l4-3 5 1 3-1 6 4v4M3 8v7l4 3" /><path d="m7 15 3 3a1.4 1.4 0 0 0 2-2l-2-2" /></Svg>;
export function CodIcon({ size = 30 }: { size?: number }) {
  return <span aria-hidden="true" className="font-black leading-none tracking-tight" style={{ fontSize: size * 0.8 }}>COD</span>;
}
export const ChartIcon = (p: IconProps) => <Svg {...p}><path d="M3 3v18h18M7 15l4-4 3 3 5-6" /></Svg>;

/* Social — filled brand glyphs */
export const FacebookIcon = (p: IconProps) => <Fill {...p}><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" /></Fill>;
export const InstagramIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" /></Svg>;
export const LinkedinIcon = (p: IconProps) => <Fill {...p}><path d="M5 9h3v10H5zM6.5 4.6a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10 9h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.6 2 3.6 4.6V19h-3v-5c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V19H10z" /></Fill>;
export const YoutubeIcon = (p: IconProps) => <Fill {...p}><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" /></Fill>;
export const WhatsappIcon = (p: IconProps) => <Svg strokeWidth={1.8} {...p}><path d="M3 21l1.6-4.9A9 9 0 1 1 8 19.5L3 21z" /><path d="M9 8.8c0 3.3 2.7 6 6 6l1.2-1.400-1.900-1-.9.800a4.200 4.200 0 0 1-1.900-1.900l.8-.9-1-1.900L9 8.800z" /></Svg>;

const SOCIAL_MAP = { facebook: FacebookIcon, instagram: InstagramIcon, linkedin: LinkedinIcon, whatsapp: WhatsappIcon, youtube: YoutubeIcon } as const;
export function SocialIcon({ name, ...p }: IconProps & { name: keyof typeof SOCIAL_MAP }) {
  const C = SOCIAL_MAP[name];
  return <C {...p} />;
}

const SERVICE_MAP = { cube: CubeIcon, pickup: PickupIcon, document: DocumentIcon, globe: GlobeIcon } as const;
export function ServiceGlyph({ name, size = 30 }: { name: "cube" | "pickup" | "cod" | "document" | "globe"; size?: number }) {
  if (name === "cod") return <CodIcon size={size} />;
  const C = SERVICE_MAP[name];
  return <C size={size} />;
}
