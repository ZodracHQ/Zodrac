import type { AnchorHTMLAttributes } from "react";
import { createStore, useStore } from "./api.ts";

const here = () => location.pathname + location.search;
const address = createStore(here());
addEventListener("popstate", () => address.set(here()));

export function go(to: string) {
  if (to === here()) return;
  history.pushState(null, "", to);
  address.set(to);
  scrollTo(0, 0);
}

export function useAddress(): URL {
  return new URL(useStore(address), location.origin);
}

/** A real link, so that opening in a new tab and copying the address work. */
export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a
      {...rest}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        go(href);
      }}
    />
  );
}
