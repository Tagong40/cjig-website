import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { editorEnabled } from '@/lib/site';
import KeystaticApp from './keystatic';

export const metadata: Metadata = { title: 'Editor', robots: { index: false, follow: false } };

export default function EditorLayout() {
  if (!editorEnabled) notFound();
  return <KeystaticApp />;
}
