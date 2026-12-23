import React, { useState } from 'react';
import { Linking, Platform, Share, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { translate } from '../../lib/i18n';
import { publishSlug, slugState, type SlugState } from '../../lib/eventDraft';
import { shareableLink, syncPreview } from '../../lib/publishEvent';
import { CREATE_STRINGS } from '../../lib/strings/createEvent';
import { AppText } from '../../shared/AppText';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import type { StepProps } from './types';

const COPIED_MESSAGE_MS = 2500;
const STATE_KEYS = { empty: 'linkEmpty', invalid: 'linkInvalid', reserved: 'linkReserved', available: 'linkAvailable' } as const satisfies Record<SlugState, string>;

export function openInBrowser(url: string) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer');
  else Linking.openURL(url);
}

/** The link name, with copy and open for the guest link. */
export function LinkPanel({ draft, update, locale }: Omit<StepProps, 'onBack'>) {
  const t = translate(CREATE_STRINGS, locale);
  const [isCopied, setIsCopied] = useState(false);
  const slug = publishSlug(draft);
  const url = shareableLink(draft, slug);
  const state = slugState(draft.slug);

  const copy = async () => {
    await syncPreview(draft, slug);
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) await navigator.clipboard.writeText(url);
    else await Share.share({ message: url, url });
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_MESSAGE_MS);
  };
  const open = async () => {
    await syncPreview(draft, slug);
    openInBrowser(url);
  };

  return (
    <View style={styles.panel}>
      <Input label={t('linkLabel')} autoCapitalize="none" placeholder="your-event-name" value={draft.slug} onChangeText={(value) => update({ slug: value.replace(/\s+/g, '-').toLowerCase() })} />
      <AppText size={13} color={state === 'available' ? tokens.colors.success : tokens.colors.danger}>{t(STATE_KEYS[state])}</AppText>
      <AppText size={13} color={tokens.colors.muted} selectable>{url}</AppText>
      <View style={styles.row}>
        <Button variant="secondary" label={isCopied ? t('copied') : t('copyLink')} onPress={copy} style={styles.grow} />
        <Button variant="secondary" label={t('openLink')} onPress={open} />
      </View>
      <AppText size={13} lineHeight={18} color={tokens.colors.faint}>{t('lockNote')}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: 16, gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  grow: { flex: 1 },
});
