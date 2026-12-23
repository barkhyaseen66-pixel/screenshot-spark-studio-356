import { createFileRoute } from '@tanstack/react-router';
import { BookSection, ConnectBanner } from '@/components/site/sections';
import { pageMeta } from '@/lib/site-content';
export const Route = createFileRoute('/about-the-book')({ head: () => pageMeta('The Adventures of Clyde | Niki Tucci Books', 'Meet Clyde, the Radioactive Super Cat. Discover a children’s book series about turning weaknesses into strengths and setbacks into divine detours.'), component: BookPage });
function BookPage() { return <><div className="page-heading container"><span className="eyebrow">THE ADVENTURES OF CLYDE</span><h1>Small paws.<br/><em>Extraordinary possibilities.</em></h1></div><BookSection full/><ConnectBanner/></>; }
