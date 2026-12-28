import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AnimatedCardPreviewModal } from '../components/AnimatedCardPreviewModal';
import { publishSlug } from '../lib/eventDraft';
import { translate } from '../lib/i18n';
import { eventNames } from '../lib/publishEvent';
import { CREATE_STRINGS } from '../lib/strings/createEvent';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { Ornament } from '../shared/Ornament';
import { Segmented } from '../shared/Segmented';
import { TextLink } from '../shared/TextLink';
import { cardNames } from './create/CardThumb';
import { InvitationPreview } from './create/InvitationPreview';
import { StepLayout } from './create/StepLayout';
import type { StepProps } from './create/types';

interface Props extends StepProps {
  onChangeCard: () => void;
  onEditDetails: () => void;
  onPublish: (slug: string) => void;
}

export function PreviewScreen(props: Props) {
  const { draft, update, locale } = props;
  const t = translate(CREATE_STRINGS, locale);
  const slug = publishSlug(draft);
  const [isAnimOpen, setIsAnimOpen] = useState(false);

  const names = cardNames(draft, draft.cardLang);
  const resolved = eventNames(draft);
  const brideName = names[0] ?? (draft.cardLang === 'bn' ? 'কনে' : 'Bride');
  const groomName = names[1] ?? brideName;
  const eventTitle = draft.cardLang === 'bn' ? resolved.titleBn : resolved.titleEn;
  const venueText = [draft.venueStr.trim(), draft.landmarkStr.trim()].filter(Boolean).join(', ') || 'Dhaka';

  return (
    <StepLayout
      title={t('previewTitle')}
      backLabel={t('back')}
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
        <InvitationPreview draft={draft} side="inside" />
      </View>
      <View style={styles.animAction}>
        <Button
          variant="outline"
          label={locale === 'bn' ? 'লাইভ অ্যানিমেশন দেখুন ✨' : 'Play Live Animation ✨'}
          onPress={() => setIsAnimOpen(true)}
        />
      </View>
      <View style={styles.center}>
        <TextLink label={t('changeCard')} icon={<Ornament name="changeCard" width={18} height={18} />} onPress={props.onChangeCard} />
      </View>

      <AnimatedCardPreviewModal
        visible={isAnimOpen}
        animStyle={draft.animStyle}
        groomName={groomName}
        brideName={brideName}
        eventTitle={eventTitle}
        dateText={draft.dateStr.trim() || '15 January 2027'}
        timeText={draft.timeStr.trim() || '7:30 PM'}
        venueText={venueText}
        mapsUrl={draft.mapsUrl.trim() || undefined}
        onClose={() => setIsAnimOpen(false)}
      />
    </StepLayout>
  );
}

const styles = StyleSheet.create({
  watermark: { position: 'absolute', top: 222, left: 25, opacity: 0.11 },
  headingRow: { marginTop: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  card: { marginTop: 22, alignItems: 'center' },
  animAction: { marginTop: 14 },
  center: { alignItems: 'center', marginTop: 8 },
});
