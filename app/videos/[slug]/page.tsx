import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VideoWatch } from '../../../src/VideoLibrary.jsx';
import { getVideo, videoRegistry } from '../../../src/videoRegistry.js';
import { getVideoMetadata, getVideoSchema } from '../../../src/videoDiscovery.js';
import { getTreatment } from '../../../src/treatmentData.js';

type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return videoRegistry.map(v=>({slug:v.watchSlug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const video=getVideo((await params).slug);
  return video ? getVideoMetadata(video) as Metadata : {};
}
export default async function Page({params}:Props){
  const video=getVideo((await params).slug);
  if(!video) notFound();
  const treatment=getTreatment(video.treatmentSlug);
  if(!treatment) notFound();
  const related=[...videoRegistry.filter(v=>v.id!==video.id&&v.topic===video.topic),...videoRegistry.filter(v=>v.id!==video.id&&v.topic!==video.topic)].slice(0,3);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(getVideoSchema(video)).replace(/</g,'\\u003c')}}/>
    <VideoWatch video={video} treatmentLabel={treatment.label} related={related}/>
  </>;
}
