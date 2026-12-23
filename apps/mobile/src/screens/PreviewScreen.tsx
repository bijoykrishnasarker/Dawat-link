import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { translate } from '../lib/i18n';
import { publishSlug } from '../lib/eventDraft';
import { shareableLink, syncPreview } from '../lib/publishEvent';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Chip } from '../shared/Chip';
import { Ornament } from '../shared/Ornament';
import { Segmented } from '../shared/Segmented';
import { TextLink } from '../shared/TextLink';
import { TEMPLATE_STRINGS } from '../lib/strings/templates';
import { InvitationPreview } from './create/InvitationPreview';
import { LinkPanel, openInBrowser } from './create/LinkPanel';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  onChangeCard: () => void;
  onEditDetails: () => void;
  onAnimate: () => void;
  onPublish: (slug: string) => void;
}

export function PreviewScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const sides = translate(TEMPLATE_STRINGS, locale);
  const [side, setSide] = useState<'cover' | 'inside'>('inside');
  const slug = publishSlug(draft);

  const openPreview = async () => {
    update({ slug });
    await syncPreview(draft, slug);
    openInBrowser(shareableLink(draft, slug));
  };

  return (
    <StepLayout
      title={t('previewTitle')}
      backLabel={t('back')}
      locale={locale}
      onChangeLocale={props.onChangeLocale}
      onBack={props.onBack}
      step={3}
      stepCaption={t('previewStep')}
      backdrop={<Ornament name="previewRosette" width={340} height={340} style={styles.watermark} />}
      footer={
        <>
          <Button label={t('publish')} onPress={() => props.onPublish(slug)} />
          <Button variant="secondary" label={t('editDetails')} onPress={props.onEditDetails} />
        </>
      }
    >
      <View style={styles.headingRow}>
        <AppText accessibilityRole="header" size={26} lineHeight={30} weight="700">{t('previewHeading')}</AppText>
        <Segmented label={t('cardLanguage')} options={[{ key: 'bn', label: 'বাংলা' }, { key: 'en', label: 'English' }]} value={draft.cardLang} onChange={(cardLang) => update({ cardLang })} />
      </View>
      <View style={styles.card}>
        <InvitationPreview draft={draft} side={side} />
      </View>
      <View style={styles.center}>
        <TextLink label={t('changeCard')} icon={<Ornament name="changeCard" width={18} height={18} />} onPress={props.onChangeCard} />
      </View>
      <View style={styles.sides}>
        <Chip label={sides('cover')} selected={side === 'cover'} onPress={() => setSide('cover')} />
        <Chip label={sides('inside')} selected={side === 'inside'} onPress={() => setSide('inside')} />
        <Chip label={t('animate')} selected={false} onPress={props.onAnimate} />
      </View>
      <LinkPanel draft={draft} update={update} locale={locale} />
      <View style={styles.center}>
        <TextLink label={t('openPreview')} onPress={openPreview} />
      </View>
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  watermark: { position: 'absolute', top: 222, left: 25, opacity: 0.11 },
  headingRow: { marginTop: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  card: { marginTop: 22, alignItems: 'center' },
  center: { alignItems: 'center', marginTop: 8 },
  sides: { marginTop: 8, flexDirection: 'row', justifyContent: 'center', gap: 8 },
});
