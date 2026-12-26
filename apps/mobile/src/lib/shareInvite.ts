import { Linking, Platform, Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';

export type ShareChannel = 'WhatsApp' | 'imo' | 'Messenger' | 'SMS' | 'More';
export type ShareResult = 'opened' | 'shared' | 'copied' | 'failed';

export function openUrl(url: string) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    Linking.openURL(url);
  }
}

export async function copyTextSafe(text: string): Promise<boolean> {
  if (Platform.OS !== 'web') {
    try {
      await Clipboard.setStringAsync(text);
      return true;
    } catch {
      return false;
    }
  }
  if (typeof document !== 'undefined') {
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

/** The phone's or browser's own share list, which includes every installed app. */
async function openShareList(title: string, text: string): Promise<ShareResult> {
  if (Platform.OS !== 'web') {
    await Share.share({ title, message: text });
    return 'shared';
  }
  if (typeof navigator !== 'undefined' && navigator.share) {
    // Closing the list rejects; that is not an error.
    await navigator.share({ title, text }).catch(() => null);
    return 'shared';
  }
  return (await copyTextSafe(text)) ? 'copied' : 'failed';
}

export async function sendInvite(channel: ShareChannel, hostNames: string, url: string): Promise<ShareResult> {
  const text = inviteMessage(hostNames, url);
  const title = `${hostNames} — DawatLink`;
  const encoded = encodeURIComponent(text);

  if (channel === 'WhatsApp') {
    if (Platform.OS === 'web') openUrl(`https://wa.me/?text=${encoded}`);
    else await Linking.openURL(`whatsapp://send?text=${encoded}`).catch(() => Linking.openURL(`https://wa.me/?text=${encoded}`));
    return 'opened';
  }
  if (channel === 'SMS') {
    if (Platform.OS !== 'web') await Linking.openURL(`sms:?body=${encoded}`).catch(() => Share.share({ title, message: text }));
    else if (typeof window !== 'undefined') window.location.href = `sms:?body=${encoded}`;
    return 'opened';
  }
  return openShareList(title, text);
}
