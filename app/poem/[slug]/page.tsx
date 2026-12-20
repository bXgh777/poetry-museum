// src/app/poem/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { POEMS } from '@/data/poems';
import PoemExhibition from '@/components/PoemExhibition';

export function generateStaticParams() {
  return POEMS.map((poem) => ({
    slug: poem.slug,
  }));
}

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const poem = POEMS.find((p) => p.slug === slug);

  if (!poem) return notFound();

  return <PoemExhibition poem={poem} />;
}
