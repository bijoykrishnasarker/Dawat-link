import React from 'react';
import { StyleSheet, View } from 'react-native';
import { translate } from '../../lib/i18n';
import { isCoupleEvent } from '../../lib/eventDraft';
import { CREATE_STRINGS } from '../../lib/strings/createEvent';
import { Input } from '../../shared/Input';
import { PhotoField } from './PhotoField';
import type { StepProps } from './types';

/** Names, family lines and photos, in the language picked for editing. */
export function PeopleFields({ draft, update, locale }: Omit<StepProps, 'onBack'>) {
  const t = translate(CREATE_STRINGS, locale);
  const suffix = draft.editLang === 'en' ? 'En' : 'Bn';
  const text = (field: 'brideName' | 'groomName' | 'brideParents' | 'groomParents' | 'honoree' | 'parents') => {
    const key = `${field}${suffix}` as const;
    return { value: draft[key], onChangeText: (value: string) => update({ [key]: value }) };
  };
  const photo = { uploadLabel: t('upload'), changeLabel: t('change'), removeLabel: t('remove') };

  if (!isCoupleEvent(draft.category)) {
    return (
      <View style={styles.column}>
        <Input label={t('honoree')} {...text('honoree')} />
        <Input label={t('familyLine')} {...text('parents')} />
        <PhotoField label={t('photo')} value={draft.couplePhotoUrl} onChange={(couplePhotoUrl) => update({ couplePhotoUrl })} {...photo} />
      </View>
    );
  }
  return (
    <View style={styles.column}>
      <View style={styles.row}>
        <Input label={t('brideName')} containerStyle={styles.half} {...text('brideName')} />
        <Input label={t('groomName')} containerStyle={styles.half} {...text('groomName')} />
      </View>
      <Input label={t('brideParents')} {...text('brideParents')} />
      <Input label={t('groomParents')} {...text('groomParents')} />
      <View style={styles.row}>
        <PhotoField label={t('bridePhoto')} value={draft.bridePhotoUrl} onChange={(bridePhotoUrl) => update({ bridePhotoUrl })} {...photo} />
        <PhotoField label={t('groomPhoto')} value={draft.groomPhotoUrl} onChange={(groomPhotoUrl) => update({ groomPhotoUrl })} {...photo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  column: { gap: 16 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
});
