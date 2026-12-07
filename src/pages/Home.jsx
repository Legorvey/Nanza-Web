import { AboutTeaser } from '../components/sections/AboutTeaser.jsx';
import { Capabilities } from '../components/sections/Capabilities.jsx';
import { ContactBlock } from '../components/sections/ContactBlock.jsx';
import { Hero } from '../components/sections/Hero.jsx';
import { SelectedWork } from '../components/sections/SelectedWork.jsx';
import { siteConfig } from '../content/site.config.js';
import { getFeaturedProjects } from '../lib/projects.js';
import { useRef } from 'react';
import { useEditorialMotion } from '../lib/useEditorialMotion.js';

export default function Home() {
  const rootRef = useRef(null);
  useEditorialMotion(rootRef);
  const featured = getFeaturedProjects(4);

  return (
    <>
      <title>{siteConfig.seo.defaultTitle}</title>
      <meta name="description" content={siteConfig.seo.description} />

      <div ref={rootRef}>
        <Hero />
        <SelectedWork projects={featured} />
        <Capabilities />
        <AboutTeaser />
        <ContactBlock />
      </div>
    </>
  );
}
