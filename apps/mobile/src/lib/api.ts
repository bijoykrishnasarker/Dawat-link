import { API_BASE_URL, supabase } from './supabase';

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${API_BASE_URL}/api/v1${path}`, {
    ...init,
    headers: {
      ...headers,
      ...(init?.headers as Record<string, string> | undefined),
    },
  });
  const json = (await res.json()) as { data?: T; error?: { code: string; messageKey: string } };
  if (!res.ok || !json.data) {
    throw new Error(json.error?.code ?? `HTTP_${res.status}`);
  }
  return json.data;
}

export const dawatApi = {
  checkSlug: (slug: string) =>
    apiRequest<{ slug: string; available: boolean; reason: string | null }>(
      `/events/check-slug?slug=${encodeURIComponent(slug)}`
    ),

  listMyEvents: () => apiRequest<Array<Record<string, unknown>>>('/me/events'),

  createEvent: (payload: Record<string, unknown>) =>
    apiRequest<Record<string, unknown>>('/events', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  upsertSubEvents: (eventId: string, subEvents: Array<Record<string, unknown>>) =>
    apiRequest<Array<Record<string, unknown>>>(`/events/${eventId}/sub-events`, {
      method: 'PUT',
      body: JSON.stringify({ subEvents }),
    }),

  publishEvent: (eventId: string) =>
    apiRequest<Record<string, unknown>>(`/events/${eventId}/publish`, {
      method: 'POST',
    }),

  rotateGroupToken: (eventId: string, visibilityGroup: 'family' | 'vip') =>
    apiRequest<{ token: string; visibilityGroup: string }>(`/events/${eventId}/group-tokens`, {
      method: 'POST',
      body: JSON.stringify({ visibilityGroup }),
    }),

  getEventRsvps: (eventId: string) =>
    apiRequest<{ items: Array<Record<string, unknown>>; ceremonyBreakdown: Array<Record<string, unknown>> }>(
      `/events/${eventId}/rsvps`
    ),

  addManualRsvp: (eventId: string, payload: Record<string, unknown>) =>
    apiRequest<{ rsvpId: string }>(`/events/${eventId}/rsvps/manual`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  toggleWishVisibility: (eventId: string, rsvpId: string, isWishHidden: boolean) =>
    apiRequest<{ updated: boolean }>(`/events/${eventId}/rsvps/${rsvpId}/wish`, {
      method: 'PATCH',
      body: JSON.stringify({ isWishHidden }),
    }),

  generateAiCard: (payload: Record<string, unknown>) =>
    apiRequest<{ generationId: string; status: string; isWatermarked: boolean }>('/ai/generate-card', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  unlockAiPreview: (generationId: string) =>
    apiRequest<{ id: string; outputImageUrl: string; isWatermarked: boolean }>(
      `/ai/generations/${generationId}/unlock`,
      { method: 'POST' }
    ),

  generateAiCopy: (payload: Record<string, unknown>) =>
    apiRequest<{ en: string; bn: string }>('/ai/generate-copy', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteMyAccount: () =>
    apiRequest<{ deleted: boolean }>('/me', {
      method: 'DELETE',
    }),
};
