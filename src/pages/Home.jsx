import { Capabilities } from '../components/sections/Capabilities.jsx';
// Stashed for later development: import { ContactBlock } from '../components/sections/ContactBlock.jsx';
import { Hero } from '../components/sections/Hero.jsx';
import { SelectedWork } from '../components/sections/SelectedWork.jsx';
import { siteConfig } from '../content/site.config.js';
import { getFeaturedProjects } from '../lib/projects.js';

export default function Home() {
  const featured = getFeaturedProjects(4);

  return (
    <>
      <title>{siteConfig.seo.defaultTitle}</title>
      <meta name="description" content={siteConfig.seo.description} />

      <div>
        <Hero />
        <SelectedWork projects={featured} />
        <Capabilities />
        {/* Stashed for later development: <ContactBlock /> */}
      </div>
    </>
  );
}
