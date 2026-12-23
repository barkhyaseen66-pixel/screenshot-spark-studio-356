import cover from '@/assets/clyde-cover.jpg.asset.json';
export function BookCover({ priority = false }: { priority?: boolean }) {
  return <div className="book-cover"><img src={cover.url} alt="Original front cover of The Adventures of Clyde: The Radioactive Super Cat by Niki Tucci" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} /></div>;
}
