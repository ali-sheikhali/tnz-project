const socialLinks = [
  {
    href: "https://instagram.com",
    label: "اینستاگرام",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "https://t.me",
    label: "تلگرام",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M21.8 4.6c.3-1.2-.9-2.1-2-1.6L2.7 9.8c-1.3.5-1.2 2.4.1 2.8l4.4 1.4 1.7 5.2c.4 1.2 2 1.5 2.8.5l2.5-3 4.6 3.4c1 .7 2.4.2 2.7-1l2.9-14.5ZM9.4 13.2l8.7-7.1c.2-.1.4.1.2.3l-7.2 7.8-.3 3.1-1.4-4.1Z" />
      </svg>
    ),
  },
  {
    href: "https://wa.me/",
    label: "واتساپ",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2a9.9 9.9 0 0 0-8.5 15.1L2.3 22l5-1.2A9.9 9.9 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .7.7-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.7.9c-.1.1-.2.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.2-.5c.1-.2 0-.4 0-.5l-.7-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.2 5 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.4-.6 1.6-1.1.2-.5.2-1 .2-1.1 0-.1-.2-.2-.4-.3Z" />
      </svg>
    ),
  },
];

export default function SocialLinks({
  className = "flex items-center gap-4",
  itemClassName = "flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition-colors hover:border-red-600 hover:text-red-500",
}: {
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={className}>
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={itemClassName}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}
