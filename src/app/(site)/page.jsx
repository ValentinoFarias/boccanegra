/* =============================================================================
   page.jsx  (route: "/")
   Kept thin on purpose: it only gathers the data and passes it to the
   HomePage view. When a CMS is added, the data fetching goes here.
   ============================================================================= */

import HomePage from "@/views/HomePage";
import { band, release, shows, socials } from "@/data/site";

export default function Page() {
  return <HomePage band={band} release={release} shows={shows} socials={socials} />;
}
