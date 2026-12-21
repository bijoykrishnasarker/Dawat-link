import { redirect } from 'next/navigation';
/*
 * Old Guest UI (GuestInviteExperience) commented out as requested.
 * All invitations & event videos now live on the unified /e/[eventId] experience.
 *
 * import type { Metadata } from 'next';
 * import { notFound } from 'next/navigation';
 * import type { PublicInviteResponse } from '@dawatlink/contracts';
 * import { GuestInviteExperience } from '@/components/GuestInviteExperience';
 * import { SAMPLE_WEDDING_INVITE } from '@/lib/sampleData';
 */

export default async function GuestInvitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/e/${encodeURIComponent(slug)}`);
}
