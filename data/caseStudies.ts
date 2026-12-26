import { devengo } from "./cases/devengo";
import { forma } from "./cases/forma";
import { readstack } from "./cases/readstack";
import { verificamente } from "./cases/verificamente";
import type { CaseStudy } from "./types";

// Published cases. Adding one here gives it its sitemap entries and the link from
// its project. Its page is a folder in `app/[locale]/projects/`, and the tests
// check that every case has one, and no other folder is there.
export const caseStudies: CaseStudy[] = [forma, readstack, devengo, verificamente];
