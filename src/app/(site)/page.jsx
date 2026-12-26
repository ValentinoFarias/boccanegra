/* =============================================================================
   page.jsx  (route: "/")
   Kept thin on purpose: it only gathers the data and passes it to the
   HomePage view. When a CMS is added, the data fetching goes here.
   ============================================================================= */

import HomePage from "@/views/HomePage";
import { albums } from "@/data/albums";
import { teeth } from "@/data/teeth";

export default function Page() {
  return <HomePage teeth={teeth} albums={albums} />;
}
