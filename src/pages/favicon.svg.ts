import type { APIRoute } from "astro";
import { DATA } from "@/data/resume";
import { faviconSvg } from "@/lib/favicon";

// Tab icon. Shows the green "Open to work" dot while
// sections.contact.availability is set, and drops it when that's null.
export const GET: APIRoute = () =>
  new Response(
    faviconSvg({ dot: Boolean(DATA.sections.contact.availability) }),
    { headers: { "Content-Type": "image/svg+xml" } },
  );
