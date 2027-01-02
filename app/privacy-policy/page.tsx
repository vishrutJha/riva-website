import type { Metadata } from 'next';
import PrivacyPolicyPage from '../../src/PrivacyPolicyPage.jsx';
import { primaryPageMetadata } from '../../src/pageMetadata.js';
export const metadata: Metadata = primaryPageMetadata.privacy as Metadata;
export default function Page() { return <PrivacyPolicyPage />; }
