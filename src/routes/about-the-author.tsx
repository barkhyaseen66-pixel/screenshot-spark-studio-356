import { createFileRoute } from '@tanstack/react-router';
import { AuthorSection, MissionSection, ConnectBanner } from '@/components/site/sections';
import { pageMeta } from '@/lib/site-content';
export const Route = createFileRoute('/about-the-author')({ head: () => pageMeta('About the Author | Niki Tucci Books', 'Meet Niki Tucci and discover how her lifelong love for animals inspired Clyde, the Radioactive Super Cat.'), component: AuthorPage });
function AuthorPage() { return <><div className="page-heading container"><span className="eyebrow">THE WOMAN BEHIND THE WORDS</span><h1>A story with <em>heart.</em></h1></div><AuthorSection full/><MissionSection/><ConnectBanner/></>; }
