'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SiteHeader, SiteFooter, APPOINTMENT_URL } from './SiteChrome.jsx';
import { VIDEO_HUB_PATH, videoPath, treatmentPathForVideo } from './videoRegistry.js';

function VideoShell({children}) {
  const [menuOpen,setMenuOpen]=useState(false);
  return <div className="riva-video-page">
    <a className="clinic-skip" href="#video-main">Skip to main content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL}/>
    <main id="video-main">{children}</main>
    <SiteFooter bookingHref={APPOINTMENT_URL}/>
  </div>;
}

function VideoCard({video,priority=false}) {
  return <article className="riva-video-card">
    <Link href={videoPath(video)} className="riva-video-card-link">
      <div className="riva-video-thumb">
        <img src={video.posterPath} alt="" width={video.width} height={video.height} loading={priority?'eager':'lazy'} decoding="async"/>
        <span className="riva-video-duration">{video.durationSeconds}s</span>
      </div>
      <div className="riva-video-card-copy">
        <p className="riva-video-topic">{video.topic}</p>
        <h2>{video.title}</h2>
        <p>{video.description}</p>
        <span className="riva-video-watch-label"><svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path d="M5 2.5 13 8l-8 5.5z" fill="currentColor"/></svg> Watch video</span>
      </div>
    </Link>
  </article>;
}

export function VideoLibrary({videos}) {
  return <VideoShell>
    <section className="riva-video-hub site-chrome-shell" aria-labelledby="riva-video-heading">
      <nav className="riva-video-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Videos</span></nav>
      <header className="riva-video-hub-heading">
        <h1 id="riva-video-heading">Understand your treatment.</h1>
        <p>Short illustrated videos about skin, hair and laser care. Explore how treatments work and what to discuss with your dermatologist.</p>
      </header>
      <div className="riva-video-grid">{videos.map((video,index)=><VideoCard key={video.id} video={video} priority={index===0}/>)}</div>
      <div className="riva-video-hub-note"><p>Illustrations are for education, not patient results or a diagnosis. Treatment suitability varies.</p><Link className="riva-button riva-button-secondary" href="/treatments">Explore treatment guides</Link></div>
    </section>
  </VideoShell>;
}
export function VideoWatch({video,treatmentLabel,related}) {
  return <VideoShell>
    <section className="riva-video-watch site-chrome-shell" aria-labelledby="riva-watch-heading">
      <nav className="riva-video-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={VIDEO_HUB_PATH}>Videos</Link></nav>
      <header className="riva-video-watch-heading"><h1 id="riva-watch-heading">{video.title}</h1><p className="riva-video-watch-meta">{video.topic} <span aria-hidden="true">·</span> {video.durationSeconds} seconds <span aria-hidden="true">·</span> Captioned illustration</p></header>
      <div className="riva-watch-grid">
        <figure className="riva-watch-player">
          <video controls playsInline muted preload="metadata" poster={video.posterPath} width={video.width} height={video.height} aria-label={video.title} aria-describedby="riva-watch-caption riva-watch-transcript">
            <source src={video.contentPath} type="video/mp4"/>
            Your browser does not support embedded video. You can read the explanation below.
          </video>
          <figcaption id="riva-watch-caption">Illustration only. Individual suitability and results vary.</figcaption>
        </figure>
        <div className="riva-watch-info">
          <h2>What this video explains</h2><p>{video.description}</p>
          <div className="riva-watch-actions">
            <Link className="riva-button riva-button-secondary" href={treatmentPathForVideo(video)}>Read the {treatmentLabel.toLowerCase()} guide</Link>
            <a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a consultation at Riva</a>
          </div>
          <p className="riva-watch-location">Dermatologist-led care in Hennur, Bengaluru.</p>
        </div>
      </div>
      <section className="riva-watch-text" aria-labelledby="riva-transcript-heading">
        <h2 id="riva-transcript-heading">Video explanation</h2>
        <div id="riva-watch-transcript">{video.transcript.map(p=><p key={p}>{p}</p>)}</div>
        <h2>Sources and further reading</h2><ul>{video.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
        <p>General patient education. A consultation is required for diagnosis and personalised treatment planning.</p>
      </section>
      {related.length>0&&<section className="riva-video-related" aria-labelledby="riva-related-heading"><div className="riva-video-related-heading"><h2 id="riva-related-heading">More to explore</h2><Link href={VIDEO_HUB_PATH}>All videos</Link></div><div className="riva-video-grid">{related.map(v=><VideoCard key={v.id} video={v}/>)}</div></section>}
    </section>
  </VideoShell>;
}
