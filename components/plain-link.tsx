import type { AnchorHTMLAttributes, ReactNode } from "react";

// A plain <a> used instead of next/link.
// vinext 1.0.0-beta.5 has a production-bundling bug: clicking a next/link
// throws "e is not a function" (navigateClientSide is lost when the navigation
// module is merged into another chunk), so links did nothing. Full page loads
// are fine for this site. Remove this once vinext is upgraded and verified.
type Href = string | { pathname?: string; hash?: string; query?: Record<string, string> };

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Href;
  children?: ReactNode;
  prefetch?: boolean | null | "auto";
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
};

function toHref(href: Href): string {
  if (typeof href === "string") return href;
  const query = href.query ? `?${new URLSearchParams(href.query).toString()}` : "";
  return `${href.pathname ?? ""}${query}${href.hash ? `#${href.hash.replace(/^#/, "")}` : ""}`;
}

export default function Link({ href, prefetch: _p, replace: _r, scroll: _s, shallow: _sh, ...rest }: Props) {
  return <a href={toHref(href)} {...rest} />;
}
