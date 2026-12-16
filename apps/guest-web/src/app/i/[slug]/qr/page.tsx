import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { PublicInviteResponse } from '@dawatlink/contracts';
import { QrPosterClient } from '@/components/QrPosterClient';
import { SAMPLE_WEDDING_INVITE } from '@/lib/sampleData';

const API_UPSTREAM_URL = process.env.API_UPSTREAM_URL || 'http://127.0.0.1:4000';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dawat.link';

async function fetchPublicInvite(
  slug: string,
  groupToken?: string
): Promise<PublicInviteResponse | null> {
  if (slug === 'rafi-weds-nusrat') return SAMPLE_WEDDING_INVITE;
  try {
    const qs = groupToken ? `?g=${encodeURIComponent(groupToken)}` : '';
    const res = await fetch(`${API_UPSTREAM_URL}/api/v1/public/invites/${slug}${qs}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data: PublicInviteResponse };
    return json.data;
  } catch {
    return null;
  }
}

export const metadata: Metadata = {
  title: 'Printable QR Poster — DawatLink',
  robots: { index: false, follow: false },
};

export default async function QrPosterPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ g?: string }>;
}) {
  const { slug } = await params;
  const { g } = await searchParams;
  const invite = await fetchPublicInvite(slug, g);

  if (!invite) notFound();

  const inviteUrl = `${SITE_URL}/i/${invite.slug}${g ? `?g=${encodeURIComponent(g)}` : ''}`;
  return <QrPosterClient invite={invite} inviteUrl={inviteUrl} />;
}
