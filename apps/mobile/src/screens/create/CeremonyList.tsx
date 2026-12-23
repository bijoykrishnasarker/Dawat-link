import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { CEREMONIES_BY_CATEGORY } from '../../lib/eventCatalog';
import { translate } from '../../lib/i18n';
import { CREATE_STRINGS } from '../../lib/strings/createEvent';
import { AppText } from '../../shared/AppText';
import { Ornament } from '../../shared/Ornament';
import { TextLink } from '../../shared/TextLink';
import type { StepProps } from './types';

const BADGE_TONES = [
  { background: tokens.colors.warningBar, text: tokens.colors.onGold },
  { background: tokens.colors.selected, text: tokens.colors.headerInk },
  { background: tokens.colors.info, text: tokens.colors.surface },
];

/** Month and day from a typed date, when the browser or phone can read it. */
function dateParts(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return { month: parsed.toLocaleString('en-GB', { month: 'short' }).toUpperCase(), day: String(parsed.getDate()) };
}

export interface CeremonyRow {
  title: string;
  when: string;
  month: string;
  day: string;
}

/** "Biye / Wedding (বিয়ে)" is shown as one name in the host's language. */
function shortTitle(title: string, locale: string): string {
  const [en, bn] = title.replace(/\)$/, '').split(' (');
  return locale === 'bn' && bn ? bn : en!.split(' / ').pop()!;
}

export function CeremonyList({ draft, update, locale, rows }: Omit<StepProps, 'onBack'> & { rows?: CeremonyRow[] }) {
  const t = translate(CREATE_STRINGS, locale);
  const [isAdding, setIsAdding] = useState(false);
  const all = CEREMONIES_BY_CATEGORY[draft.category] ?? CEREMONIES_BY_CATEGORY.wedding!;
  const shown = isAdding ? all : all.filter((ceremony) => draft.ceremonies.includes(ceremony.id));
  const date = dateParts(draft.dateStr);
  const when = [draft.dateStr.trim(), draft.timeStr.trim()].filter(Boolean).join(', ');

  // At least one ceremony always stays selected.
  const toggle = (id: string) => {
    const isOn = draft.ceremonies.includes(id);
    if (isOn && draft.ceremonies.length === 1) return;
    update({ ceremonies: isOn ? draft.ceremonies.filter((item) => item !== id) : [...draft.ceremonies, id] });
  };

  return (
    <View>
      <View style={styles.header}>
        <AppText size={16} lineHeight={22} weight="700">{t('ceremonies')}</AppText>
        <TextLink label={isAdding ? t('done') : t('add')} icon={isAdding ? undefined : <Ornament name="addSmall" width={18} height={18} />} onPress={() => setIsAdding(!isAdding)} />
      </View>
      <View style={styles.list}>
        {shown.map((ceremony, index) => {
          const isOn = draft.ceremonies.includes(ceremony.id);
          const tone = BADGE_TONES[index % BADGE_TONES.length]!;
          const row = isAdding ? undefined : rows?.[index];
          const badge = row ?? date;
          const icon = !isAdding ? 'pencil' : isOn ? 'check' : 'plus';
          return (
            <Pressable
              key={ceremony.id}
              accessibilityRole={isAdding ? 'checkbox' : 'button'}
              aria-checked={isAdding ? isOn : undefined}
              onPress={() => (isAdding ? toggle(ceremony.id) : setIsAdding(true))}
              style={[styles.row, index > 0 && styles.divider]}
            >
              <View style={[styles.badge, { backgroundColor: tone.background }]}>
                {badge ? (
                  <>
                    <AppText size={10} lineHeight={12} weight="700" color={tone.text}>{badge.month}</AppText>
                    <AppText size={17} lineHeight={20} weight="700" color={tone.text}>{badge.day}</AppText>
                  </>
                ) : (
                  <Ornament name="calendar" width={20} height={20} color={tone.text} />
                )}
              </View>
              <View style={styles.text}>
                <AppText size={15} lineHeight={20} weight="600">{row?.title ?? shortTitle(ceremony.title, locale)}</AppText>
                {(row?.when ?? when) ? <AppText size={13} lineHeight={18} color={tokens.colors.muted}>{row?.when ?? when}</AppText> : null}
              </View>
              {icon === 'check'
                ? <View style={styles.tick}><Ornament name="check" width={14} height={14} /></View>
                : <Ornament name={icon} width={18} height={18} color={tokens.colors.muted} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  list: { marginTop: 8, borderWidth: 1, borderColor: tokens.colors.border, borderRadius: tokens.radii.card, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 64, paddingHorizontal: 16, paddingVertical: 8 },
  divider: { borderTopWidth: 1, borderTopColor: tokens.colors.border },
  badge: { width: 40, height: 48, paddingTop: 4, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, minWidth: 0, gap: 2 },
  tick: { width: 24, height: 24, borderRadius: 12, backgroundColor: tokens.colors.brand, alignItems: 'center', justifyContent: 'center' },
});
