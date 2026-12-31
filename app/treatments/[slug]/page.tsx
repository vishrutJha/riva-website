import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TreatmentDetail from '../../../src/TreatmentDetail';
import AcneScarTreatmentDetail from '../../../src/AcneScarTreatmentDetail';
import GfcTreatmentDetail from '../../../src/GfcTreatmentDetail';
import MnrfTreatmentDetail from '../../../src/MnrfTreatmentDetail';
import { getAllTreatments, getTreatment } from '../../../src/treatmentData';
import { getTreatmentContent } from '../../../src/treatmentContent';
import { getTreatmentMetadata, getTreatmentFaqs, SITE_ORIGIN } from '../../../src/treatmentSeo';

type PageProps = {params: Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return getAllTreatments().filter(t=>!['laser-hair-reduction','sculptra-collagen-biostimulation'].includes(t.slug)).map(t=>({slug:t.slug}));
}
export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const {slug}=await params;
  const treatment=getTreatment(slug);
  return treatment ? getTreatmentMetadata(treatment) as Metadata : {};
}
export default async function TreatmentPage({params}:PageProps) {
  const {slug}=await params;
  const treatment=getTreatment(slug);
  const profile=getTreatmentContent(slug);
  if(!treatment || !profile) notFound();
  const related=(profile.alternatives || []).map((s:string)=>getTreatment(s)).filter(Boolean);
  const shared={treatment,profile,related,pageUrl:`${SITE_ORIGIN}${treatment.href}`};
  if(slug==='acne-scar-treatment') return <AcneScarTreatmentDetail {...shared}/>;
  if(slug==='gfc-hair-treatment') return <GfcTreatmentDetail {...shared}/>;
  if(slug==='mnrf') return <MnrfTreatmentDetail {...shared} faqs={getTreatmentFaqs(treatment,profile)}/>;
  return <TreatmentDetail {...shared} faqs={getTreatmentFaqs(treatment,profile)}/>;
}
