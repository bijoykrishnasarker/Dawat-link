import React, { useState } from 'react';
import { Platform, Share, StyleSheet, View } from 'react-native';
import { sanitizePersonalizedGreeting } from '@dawatlink/contracts';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { copyTextSafe, openUrl, sendInvite, type ShareChannel } from '../lib/shareInvite';
import { SHARE_STRINGS } from '../lib/strings/share';
import { WEB_SITE_ORIGIN } from '../lib/supabase';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { CardArt, type CardDesign } from '../shared/CardArt';
import { Input } from '../shared/Input';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Pill } from '../shared/Pill';
import { Ornament } from '../shared/Ornament';
import type { OrnamentName } from '../shared/ornaments';
import { GroupRow, RowGroup } from '../shared/RowGroup';
import { Screen } from '../shared/Screen';
import { TextLink } from '../shared/TextLink';
import { TopBar } from '../shared/TopBar';
import { INITIAL_FAMILY_TOKEN, PrivateLinks } from './share/PrivateLinks';

const NOTICE_MS = 2800;

interface Props {
  slug: string;
  hostNamesBn: string;
  locale?: AppLocale;
  design?: CardDesign;
  /** Print export; hidden until it is built. */
  onPrint?: () => void;
  /** Plan that unlocks private links; hidden until plan limits are built. */
  familyPlan?: string;
  cardDate?: string;
  onBack: () => void;
}

const CHANNELS: Array<{ channel: ShareChannel; label: 'whatsapp' | 'imo' | 'messenger' | 'sms' | 'more'; icon?: OrnamentName; background: string; color: string }> = [
  { channel: 'WhatsApp', label: 'whatsapp', icon: 'whatsapp', background: tokens.colors.successSoft, color: tokens.colors.success },
  // The canvas has no imo drawing, so its tile carries the name.
  { channel: 'imo', label: 'imo', background: tokens.colors.infoSoft, color: tokens.colors.info },
  { channel: 'Messenger', label: 'messenger', icon: 'messenger', background: tokens.colors.facebookSoft, color: tokens.colors.facebookInk },
  { channel: 'SMS', label: 'sms', icon: 'mail', background: tokens.colors.surfaceMuted, color: tokens.colors.ink },
  { channel: 'More', label: 'more', icon: 'more', background: tokens.colors.surfaceMuted, color: tokens.colors.ink },
];

function IconTile({ icon, background, color }: { icon?: OrnamentName; background: string; color: string }) {
  return (
    <View style={[styles.iconTile, { backgroundColor: background }]}>
      {icon ? <Ornament name={icon} width={20} height={20} color={color} /> : <AppText size={13} weight="700" color={color}>imo</AppText>}
    </View>
  );
}

export function ShareSheetScreen({ slug, hostNamesBn, locale = 'en', design = 'jamdani', familyPlan, cardDate = '', onPrint, onBack }: Props) {
  const t = translate(SHARE_STRINGS, locale);
  const [guestName, setGuestName] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [showsPrivateLinks, setShowsPrivateLinks] = useState(false);
  const [familyToken, setFamilyToken] = useState(INITIAL_FAMILY_TOKEN);

  const liveUrl = `${WEB_SITE_ORIGIN}/i/${slug}`;
  const safeGuest = sanitizePersonalizedGreeting(guestName);
  const personalUrl = safeGuest ? `${liveUrl}?to=${encodeURIComponent(safeGuest)}` : liveUrl;
  const names = (hostNamesBn || slug).split(/ & | ও /);

  const showNotice = (message: string) => {
    setNotice(message);
    setTimeout(() => setNotice(null), NOTICE_MS);
  };
  const copyLink = async (url: string) => {
    if (Platform.OS === 'web') {
      const isCopied = await copyTextSafe(url);
      showNotice(`${isCopied ? t('copied') : t('linkReady')} ${url}`);
      return;
    }
    await Share.share({ message: url });
  };
  const send = async (channel: ShareChannel) => {
    const url = guestName.trim() ? personalUrl : liveUrl;
    const result = await sendInvite(channel, hostNamesBn, url);
    if (result === 'copied') showNotice(t('messageCopied'));
    if (result === 'failed') showNotice(`${t('linkReady')} ${url}`);
  };
  const chevron = <Ornament name="chevron" width={18} height={18} color={tokens.colors.faint} />;

  return (
    <Screen>
      <View style={styles.backdrop}>
        <MaroonHeader height={384} jali="shareJali" rosette={{ name: 'shareRosette', size: 300, top: 26, right: 45, opacity: 0.42 }} hasArch />
      </View>
      <View style={styles.bleed}>
        <TopBar title={t('title')} backLabel={t('back')} onBack={onBack} onDark right={<TextLink size={15} color={tokens.colors.headerInk} label={t('done')} onPress={onBack} />} />
      </View>
      <View style={styles.hero}>
        <View>
          <CardArt design={design} width={92} height={124} radius={10} title={design === 'holud' ? 'গায়ে হলুদ' : 'শুভ বিবাহ'} names={names} date={cardDate} label={t('live')} style={styles.cardShadow} />
          <View style={styles.tick}>
            <Ornament name="bigTick" width={16} height={16} color={tokens.colors.surface} />
          </View>
        </View>
        <AppText accessibilityRole="header" size={26} lineHeight={33} weight="700" color={tokens.colors.headerInk} style={styles.title}>মাশাআল্লাহ!</AppText>
        <AppText size={16} lineHeight={22} color={tokens.colors.headerAccent}>{t('live')}</AppText>
      </View>

      <View style={styles.linkRow}>
        <Ornament name="link" width={18} height={18} color={tokens.colors.muted} />
        <AppText size={15} weight="600" numberOfLines={1} selectable style={styles.grow}>{liveUrl.replace(/^https?:\/\//, '')}</AppText>
        <Button variant="outline" label={t('copy')} icon={<Ornament name="copy" width={16} height={16} color={tokens.colors.ink} />} onPress={() => copyLink(liveUrl)} style={styles.copy} />
      </View>
      {notice && <AppText size={13} color={tokens.colors.success} style={styles.notice} accessibilityLiveRegion="polite">{notice}</AppText>}

      <View style={styles.block}>
        <RowGroup>
          {CHANNELS.map((item) => (
            <GroupRow key={item.channel} title={t(item.label)} leading={<IconTile icon={item.icon} background={item.background} color={item.color} />} trailing={chevron} onPress={() => send(item.channel)} />
          ))}
          <GroupRow title={t('qr')} leading={<IconTile icon="qr" background={tokens.colors.surfaceMuted} color={tokens.colors.ink} />} trailing={chevron} onPress={() => openUrl(`${liveUrl}/qr`)} />
          {onPrint && <GroupRow title={t('print')} subtitle={t('printHelp')} leading={<IconTile icon="print" background={tokens.colors.goldSoft} color={tokens.colors.goldText} />} trailing={chevron} onPress={onPrint} />}
        </RowGroup>
      </View>

      <View style={styles.block}>
        <RowGroup>
          <GroupRow title={t('family')} subtitle={t('familyHelp')} leading={<IconTile icon="family" background={tokens.colors.brandSoft} color={tokens.colors.brand} />} trailing={familyPlan ? <Pill tone="brand" label={familyPlan} /> : chevron} onPress={() => setShowsPrivateLinks(!showsPrivateLinks)} />
        </RowGroup>
        {showsPrivateLinks && <PrivateLinks locale={locale} publicUrl={liveUrl} familyToken={familyToken} onRenewToken={setFamilyToken} onCopy={copyLink} onNotice={showNotice} />}
      </View>

      <View style={styles.greeting}>
        <Input label={t('greetingLabel')} maxLength={40} value={guestName} onChangeText={setGuestName} />
        <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{safeGuest ? `${t('greetingReady')} ${safeGuest}` : t('greetingHint')}</AppText>
        <Button variant="secondary" label={t('copy')} onPress={() => copyLink(personalUrl)} />
      </View>
      <View style={styles.center}>
        <TextLink label={t('openLive')} onPress={() => openUrl(liveUrl)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 384 },
  bleed: { marginHorizontal: -20 },
  hero: { marginTop: 20, alignItems: 'center' },
  cardShadow: { ...tokens.shadows.invitation },
  tick: { position: 'absolute', right: -10, bottom: -10, width: 32, height: 32, borderRadius: 16, borderWidth: 3, borderColor: tokens.colors.header, backgroundColor: tokens.colors.successBar, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 22 },
  linkRow: { marginTop: 52, flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingLeft: 14, paddingRight: 8, borderRadius: tokens.radii.button, backgroundColor: tokens.colors.surfaceMuted },
  grow: { flex: 1 },
  copy: { minHeight: 40, paddingHorizontal: 14, borderRadius: 12, gap: 6 },
  notice: { marginTop: 8 },
  block: { marginTop: 14 },
  iconTile: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  greeting: { marginTop: 24, gap: 8 },
  center: { alignItems: 'center', marginTop: 8 },
});
