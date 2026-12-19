import { siteConfig } from "@/site.config";
import { InstagramIcon, TikTokIcon } from "./Icons";

export function SocialLinks({ className = "", withLabels = false }: { className?: string; withLabels?: boolean }) {
  const links = [
    { href: siteConfig.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: siteConfig.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  ];
  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-opacity hover:opacity-60"
            aria-label={withLabels ? undefined : `${label} (nouvel onglet)`}
          >
            <Icon width={withLabels ? 18 : 20} height={withLabels ? 18 : 20} />
            {withLabels && <span className="text-sm">{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
