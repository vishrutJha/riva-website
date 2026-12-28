import Link from 'next/link';
import { getTreatmentVideo,videoPath } from './videoRegistry.js';

export default function TreatmentVideoLink({slug}) {
  const video=getTreatmentVideo(slug);
  if(!video)return null;
  return <Link className="riva-treatment-video-link" href={videoPath(video)}>Watch with the full video explanation</Link>;
}
