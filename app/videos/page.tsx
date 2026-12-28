import type { Metadata } from 'next';
import { VideoLibrary } from '../../src/VideoLibrary.jsx';
import { videoRegistry } from '../../src/videoRegistry.js';
import { videoHubMetadata } from '../../src/videoDiscovery.js';
export const metadata: Metadata = videoHubMetadata as Metadata;
export default function Page() {return <VideoLibrary videos={videoRegistry}/>;}
