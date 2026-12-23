import { Linking, Platform, Share } from 'react-native';

export type ShareChannel = 'WhatsApp' | 'Messenger' | 'SMS';

export function openUrl(url: string) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    Linking.openURL(url);
  }
}

export async function copyTextSafe(text: string): Promise<boolean> {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export function inviteMessage(hostNames: string, url: string): string {
  return `পরম করুণাময় আল্লাহর অশেষ রহমতে ${hostNames}-এর শুভ অনুষ্ঠানে আপনার সাদর আমন্ত্রণ রইল।\n${url}`;
}

/** Sends the invitation; on web it returns once the message is on the clipboard. */
export async function sendInvite(channel: ShareChannel, hostNames: string, url: string) {
  const text = inviteMessage(hostNames, url);
  const title = `${hostNames} — DawatLink`;
  const encoded = encodeURIComponent(text);

  if (Platform.OS === 'web') {
    await copyTextSafe(text);
    if (channel === 'WhatsApp') openUrl(`https://wa.me/?text=${encoded}`);
    else if (channel === 'Messenger') openUrl('https://www.messenger.com/');
    else if (typeof window !== 'undefined') window.location.href = `sms:?body=${encoded}`;
    return;
  }
  if (channel === 'WhatsApp') {
    Linking.openURL(`whatsapp://send?text=${encoded}`).catch(() => Linking.openURL(`https://wa.me/?text=${encoded}`));
    return;
  }
  if (channel === 'Messenger') {
    await Share.share({ title, message: text });
    return;
  }
  Linking.openURL(`sms:?body=${encoded}`).catch(() => Share.share({ title, message: text }));
}
