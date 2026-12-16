import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { PublicInviteResponse } from '@dawatlink/contracts';
import { GuestInviteExperience } from '@/components/GuestInviteExperience';
import { SAMPLE_WEDDING_INVITE } from '@/lib/sampleData';

const API_UPSTREAM_URL = process.env.API_UPSTREAM_URL || 'http://127.0.0.1:4000';

async function fetchPublicInvite(
  slug: string,
  groupToken?: string
): Promise<PublicInviteResponse | null> {
  try {
    const qs = groupToken ? `?g=${encodeURIComponent(groupToken)}` : '';
    const res = await fetch(`${API_UPSTREAM_URL}/api/v1/public/invites/${slug}${qs}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = (await res.json()) as { data: PublicInviteResponse };
      return json.data;
    }
  } catch {
    // fallback below
  }
  if (slug === 'rafi-weds-nusrat') {
    return SAMPLE_WEDDING_INVITE;
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const invite = await fetchPublicInvite(slug);
  if (!invite) return { title: 'Invitation Not Found — DawatLink' };

  return {
    title: `${invite.hostNames.en} — ${invite.title.en}`,
    description: invite.message.en,
    robots: { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: 'DawatLink',
      title: `${invite.hostNames.bn} | ${invite.title.bn}`,
      description: invite.message.bn,
      images: invite.artwork.ogImageUrl
        ? [{ url: invite.artwork.ogImageUrl, width: 1200, height: 630 }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${invite.hostNames.en} — ${invite.title.en}`,
      description: invite.message.en,
    },
  };
}

export default async function GuestInvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ g?: string; to?: string }>;
}) {
  const { slug } = await params;
  const { g, to } = await searchParams;
  const invite = await fetchPublicInvite(slug, g);

  if (!invite) {
    notFound();
  }

  return <GuestInviteExperience invite={invite} groupToken={g ?? null} personalizedTo={to ?? null} />;
}
