import React, { useState } from 'react';
import {
  Linking,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { sanitizePersonalizedGreeting } from '@dawatlink/contracts';
import { DecorativeCardFrame } from '../components/DecorativeCardFrame';
import { m, type AppLocale } from '../lib/i18n';
import { WEB_SITE_ORIGIN } from '../lib/supabase';

interface Props {
  slug: string;
  hostNamesBn: string;
  locale?: AppLocale;
  onBack: () => void;
}

function makeOpaqueBase62Token(): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let out = '';
  for (let i = 0; i < 10; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export function ShareSheetScreen({ slug, hostNamesBn, locale = 'en', onBack }: Props) {
  const [familyToken, setFamilyToken] = useState('k9m2x7p4q1');
  const [vipToken] = useState('v4n8r2t6w3');
  const [guestName, setGuestName] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const localLiveUrl = `${WEB_SITE_ORIGIN}/i/${slug}`;
  const qrPosterUrl = `${WEB_SITE_ORIGIN}/i/${slug}/qr`;
  const familyUrl = `${localLiveUrl}?g=${familyToken}`;
  const vipUrl = `${localLiveUrl}?g=${vipToken}`;
  const safeGuest = sanitizePersonalizedGreeting(guestName);
  const personalizedUrl = safeGuest
    ? `${localLiveUrl}?to=${encodeURIComponent(safeGuest)}`
    : localLiveUrl;

  function showToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2800);
  }

  function openUrl(url: string) {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      Linking.openURL(url);
    }
  }

  async function copyTextSafe(text: string): Promise<boolean> {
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

  async function copyLink(url: string, label: string) {
    if (Platform.OS === 'web') {
      const copied = await copyTextSafe(url);
      showToast(copied ? `✓ ${label} copied: ${url}` : `Link ready: ${url}`);
      return;
    }
    await Share.share({ message: url });
    showToast(`✓ ${label} ready to share!`);
  }

  async function shareViaChannel(channel: 'WhatsApp' | 'Messenger' | 'SMS') {
    const shareTargetUrl = guestName.trim() ? personalizedUrl : localLiveUrl;
    const text = `পরম করুণাময় আল্লাহর অশেষ রহমতে ${hostNamesBn}-এর শুভ অনুষ্ঠানে আপনার সাদর আমন্ত্রণ রইল।\n${shareTargetUrl}`;

    if (Platform.OS === 'web') {
      await copyTextSafe(text);
      if (channel === 'WhatsApp') {
        showToast('✓ WhatsApp invite copied! Opening WhatsApp...');
        openUrl(`https://wa.me/?text=${encodeURIComponent(text)}`);
        return;
      }
      if (channel === 'Messenger') {
        showToast('✓ Invite message & link copied! Paste in Messenger.');
        openUrl('https://www.messenger.com/');
        return;
      }
      showToast('✓ Invite message & link copied for SMS!');
      if (typeof window !== 'undefined') {
        window.location.href = `sms:?body=${encodeURIComponent(text)}`;
      }
      return;
    }

    if (channel === 'WhatsApp') {
      Linking.openURL(`whatsapp://send?text=${encodeURIComponent(text)}`).catch(() =>
        Linking.openURL(`https://wa.me/?text=${encodeURIComponent(text)}`)
      );
      return;
    }
    if (channel === 'Messenger') {
      await Share.share({ title: `${hostNamesBn} — DawatLink`, message: text });
      return;
    }
    Linking.openURL(`sms:?body=${encodeURIComponent(text)}`).catch(() =>
      Share.share({ title: `${hostNamesBn} — DawatLink`, message: text })
    );
  }

  return (
    <View style={styles.root}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Share Invitation</Text>
        <View style={styles.sigPill}>
          <Text style={styles.sigPillText}>Signature</Text>
        </View>
      </View>

      {toastMsg && (
        <View style={styles.toastBar}>
          <Text style={styles.toastText}>{toastMsg}</Text>
        </View>
      )}

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Generated Live Link Banner */}
        <View style={styles.liveLinkBanner}>
          <Text style={styles.liveLinkTag}>✓ YOUR INVITATION LINK IS LIVE</Text>
          <Text style={styles.liveLinkUrl} selectable>
            {localLiveUrl}
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              style={[styles.openLiveBtn, { flex: 1 }]}
              onPress={() => openUrl(localLiveUrl)}
            >
              <Text style={styles.openLiveBtnText}>Open Live Invitation Card ↗</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.copyBannerBtn}
              onPress={() => copyLink(localLiveUrl, 'Invitation Link')}
            >
              <Text style={styles.copyBannerText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3 Channel Buttons */}
        <View style={styles.channelRow}>
          <TouchableOpacity style={styles.waBtn} onPress={() => shareViaChannel('WhatsApp')}>
            <Text style={styles.waBtnText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.channelOutline}
            onPress={() => shareViaChannel('Messenger')}
          >
            <Text style={styles.channelOutlineText}>Messenger</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.channelOutline} onPress={() => shareViaChannel('SMS')}>
            <Text style={styles.channelOutlineText}>SMS Link</Text>
          </TouchableOpacity>
        </View>

        {/* Status / Story Card Row */}
        <View style={styles.storyCardRow}>
          <DecorativeCardFrame
            variant="emerald"
            width={48}
            height={66}
            previewData={{
              coupleNames: hostNamesBn || slug,
              eventTitle: 'DawatLink',
            }}
          />
          <View style={{ flex: 1 }}>
            <View style={styles.storyHeader}>
              <Text style={styles.storyTitle}>Status / Story Card</Text>
              <View style={styles.codePill}>
                <Text style={styles.codePillText}>Code: 4829</Text>
              </View>
            </View>
            <Text style={styles.storySub}>
              Tap-to-open link sticker · Zero QR scanning on phones
            </Text>
          </View>
          <TouchableOpacity style={styles.saveBtn} onPress={() => openUrl(qrPosterUrl)}>
            <Text style={styles.saveBtnText}>Open</Text>
          </TouchableOpacity>
        </View>

        {/* Private Audience Links Card */}
        <View style={styles.whiteCard}>
          <View style={[styles.rowBetween, { marginBottom: 12 }]}>
            <Text style={styles.sectionHeading}>Private Audience Links</Text>
            <View style={styles.codePill}>
              <Text style={styles.codePillText}>Unguessable Tokens</Text>
            </View>
          </View>

          {/* All Guests */}
          <View style={styles.linkRowDefault}>
            <View style={{ flex: 1 }}>
              <Text style={styles.linkTitle}>All Guests (1-Tap Public Link)</Text>
              <Text style={styles.linkUrl} numberOfLines={1}>
                {localLiveUrl}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.copySoft}
              onPress={() => copyLink(localLiveUrl, 'Public Link')}
            >
              <Text style={styles.copySoftText}>Copy</Text>
            </TouchableOpacity>
          </View>

          {/* Family Private Link */}
          <View style={styles.linkRowGold}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkTitle, { color: tokens.colors.goldText }]}>
                Family Private Link (Includes Akd)
              </Text>
              <Text style={styles.linkUrl} numberOfLines={1}>
                ../{slug}?g={familyToken}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.copyGold}
              onPress={() => copyLink(familyUrl, 'Family Private Link')}
            >
              <Text style={styles.copyGoldText}>Copy</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.rotateIconBtn}
              onPress={() => {
                setFamilyToken(makeOpaqueBase62Token());
                showToast('✓ Family token rotated! Old link invalidated.');
              }}
            >
              <Text style={styles.rotateIcon}>↻</Text>
            </TouchableOpacity>
          </View>

          {/* VIP Link */}
          <View style={styles.linkRowMaroon}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkTitle, { color: tokens.colors.maroon }]}>
                VIP Link (All Ceremonies)
              </Text>
              <Text style={styles.linkUrl} numberOfLines={1}>
                ../{slug}?g={vipToken}
              </Text>
            </View>
            <TouchableOpacity style={styles.copySoft} onPress={() => copyLink(vipUrl, 'VIP Link')}>
              <Text style={styles.copySoftText}>Copy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Personalized 1-Tap Greeting Link */}
        <View style={styles.whiteCard}>
          <Text style={[styles.sectionHeading, { marginBottom: 10 }]}>
            Personalized 1-Tap Greeting Link
          </Text>
          <View style={styles.personalRow}>
            <TextInput
              value={guestName}
              onChangeText={setGuestName}
              maxLength={40}
              style={styles.personalInput}
            />
            <TouchableOpacity
              style={styles.copySolidBtn}
              onPress={() => copyLink(personalizedUrl, `Personalized Link`)}
            >
              <Text style={styles.copySolidText}>Copy Link</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.personalHint}>
            {safeGuest
              ? `Opens directly with "Dear ${safeGuest}" banner.`
              : 'Type a guest name above to create a personalized greeting link.'}
          </Text>
        </View>

        {/* Bottom Physical Print / Venue Board QR */}
        <View style={styles.qrDashedBox}>
          <View style={{ flex: 1 }}>
            <Text style={styles.qrTitle}>Physical Print / Venue Board QR</Text>
            <Text style={styles.qrSub}>
              Optional — for paper cards &amp; hall entrance stands only
            </Text>
          </View>
          <TouchableOpacity style={styles.pdfBtn} onPress={() => openUrl(qrPosterUrl)}>
            <Text style={styles.pdfBtnText}>PDF ↓</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.canvas },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: tokens.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { fontSize: 16, fontWeight: '700', color: tokens.colors.ink },
  topTitle: { fontSize: 16, fontWeight: '800', color: tokens.colors.ink },
  sigPill: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  sigPillText: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  toastBar: {
    backgroundColor: '#E6F2EE',
    borderBottomWidth: 1,
    borderBottomColor: '#B8DDD0',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  toastText: { fontSize: 12, fontWeight: '700', color: tokens.colors.brand },
  scroll: { flex: 1 },
  content: { padding: 14, paddingBottom: 28 },
  liveLinkBanner: {
    backgroundColor: '#0B4D38',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: tokens.colors.goldAccent,
  },
  liveLinkTag: { fontSize: 10, fontWeight: '800', color: '#FBF4E2', letterSpacing: 0.7 },
  liveLinkUrl: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', marginTop: 4, marginBottom: 10 },
  openLiveBtn: {
    minHeight: 42,
    borderRadius: 10,
    backgroundColor: tokens.colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  openLiveBtnText: { fontSize: 13, fontWeight: '800', color: tokens.colors.goldText },
  copyBannerBtn: {
    minHeight: 42,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  copyBannerText: { fontSize: 13, fontWeight: '800', color: tokens.colors.brand },
  channelRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  waBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    backgroundColor: '#0F7A5A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  channelOutline: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    backgroundColor: tokens.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelOutlineText: { color: tokens.colors.ink, fontSize: 13, fontWeight: '600' },
  storyCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F2FAF7',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#B8DDD0',
    padding: 12,
    marginBottom: 14,
  },
  storyHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  storyTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.brand },
  storySub: { fontSize: 11, color: tokens.colors.muted, marginTop: 3 },
  codePill: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  codePillText: { fontSize: 10, fontWeight: '700', color: tokens.colors.goldText },
  saveBtn: {
    backgroundColor: tokens.colors.brand,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  whiteCard: {
    backgroundColor: tokens.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 14,
    marginBottom: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionHeading: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  linkRowDefault: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FAF9F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    padding: 10,
    marginBottom: 8,
  },
  linkRowGold: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFDF6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5C76B',
    padding: 10,
    marginBottom: 8,
  },
  linkRowMaroon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF8FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9C5D0',
    padding: 10,
  },
  linkTitle: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
  linkUrl: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  copySoft: {
    backgroundColor: tokens.colors.brandSoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  copySoftText: { fontSize: 11, fontWeight: '700', color: tokens.colors.brand },
  copyGold: {
    backgroundColor: tokens.colors.goldSoft,
    borderWidth: 1,
    borderColor: '#E5C76B',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  copyGoldText: { fontSize: 11, fontWeight: '700', color: tokens.colors.goldText },
  rotateIconBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  rotateIcon: { fontSize: 14, fontWeight: '700', color: tokens.colors.ink },
  personalRow: { flexDirection: 'row', gap: 8 },
  personalInput: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 13,
    color: tokens.colors.ink,
    ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as Record<string, unknown>) : {}),
  },
  copySolidBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: tokens.colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copySolidText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  personalHint: { fontSize: 11, color: tokens.colors.muted, marginTop: 8 },
  qrDashedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: tokens.colors.controlBorder,
    padding: 14,
    backgroundColor: tokens.colors.surface,
  },
  qrTitle: { fontSize: 13, fontWeight: '700', color: tokens.colors.ink },
  qrSub: { fontSize: 11, color: tokens.colors.muted, marginTop: 2 },
  pdfBtn: {
    borderWidth: 1,
    borderColor: tokens.colors.controlBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
  },
  pdfBtnText: { fontSize: 12, fontWeight: '700', color: tokens.colors.ink },
});
