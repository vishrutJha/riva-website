import type { Metadata } from "next"; import { primaryPageMetadata } from "../../src/pageMetadata.js"; import VisitPage from "../../src/VisitPage";
export const metadata: Metadata = primaryPageMetadata.visit as Metadata;
export default function Page() { return <VisitPage />; }
