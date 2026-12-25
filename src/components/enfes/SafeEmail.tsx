import { useEffect, useState, type ReactNode } from "react";

/**
 * Shows an email address without putting it in the page's HTML, so address-harvesting bots
 * that read the HTML don't pick it up. The server renders "name [at] domain"; once the page
 * loads in a browser, the real address and its mailto link are put together in code.
 */
export function useEmail(user: string, domain: string) {
  const [address, setAddress] = useState<string | null>(null);
  useEffect(() => {
    setAddress([user, domain].join(String.fromCharCode(64)));
  }, [user, domain]);
  return {
    text: address ?? `${user} [at] ${domain}`,
    href: address ? `mailto:${address}` : undefined,
  };
}

export function SafeEmail({
  user,
  domain,
  className,
  children,
}: {
  user: string;
  domain: string;
  className?: string;
  children?: (text: string) => ReactNode;
}) {
  const { text, href } = useEmail(user, domain);
  return (
    <a href={href} className={className}>
      {children ? children(text) : text}
    </a>
  );
}
