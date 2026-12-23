import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '@dawatlink/design-tokens';
import { translate, type AppLocale } from '../lib/i18n';
import { ACCOUNT_STRINGS, PLANS } from '../lib/strings/account';
import { AppText } from '../shared/AppText';
import { Button } from '../shared/Button';
import { ListRow } from '../shared/ListRow';
import { MaroonHeader } from '../shared/MaroonHeader';
import { Ornament } from '../shared/Ornament';
import { Screen } from '../shared/Screen';

interface Props {
  locale?: AppLocale;
  /**
   * How to pay. The product passes nothing until plan activation is built,
   * and Android must never show payment buttons or instructions.
   */
  contact?: { onWhatsApp: (plan: string) => void; onFacebook: () => void };
}

export function PlansScreen({ locale = 'en', contact }: Props) {
  const t = translate(ACCOUNT_STRINGS, locale);
  const top = useSafeAreaInsets().top;
  const [chosen, setChosen] = useState<string>('Plus');
  const whatsAppLabel = locale === 'en' ? `${t('get')} ${chosen} ${t('onWhatsApp')}` : `${chosen} ${t('onWhatsApp')}`;

  return (
    <Screen
      backdrop={<View style={styles.backdrop}><MaroonHeader height={196} jali="plansJali" rosette={{ name: 'accountRosette', size: 330, top: -130, right: -120, opacity: 0.34 }} hasArch /></View>}
    >
      <View style={[styles.head, { paddingTop: Math.max(top + 14, 62) }]}>
        <AppText accessibilityRole="header" size={28} lineHeight={32} weight="700" color={tokens.colors.headerInk}>{t('plansTitle')}</AppText>
        {contact && <AppText size={15} lineHeight={22} color={tokens.colors.headerAccent} style={styles.pay}>{t('plansPay')}</AppText>}
      </View>

      <View style={styles.list} accessibilityRole="radiogroup">
        {PLANS.map((plan) => (
          <ListRow
            key={plan.name}
            radioFirst
            selected={chosen === plan.name}
            onPress={() => setChosen(plan.name)}
            title={plan.name}
            subtitle={plan[locale]}
            trailing={<AppText size={18} weight="700">{plan.price}</AppText>}
          />
        ))}
      </View>
      <AppText size={13} lineHeight={18} color={tokens.colors.faint} style={styles.note}>{t('perMonth')}</AppText>

      {contact && (
        <View style={styles.actions}>
          <Button label={whatsAppLabel} icon={<Ornament name="payWhatsapp" width={20} height={20} color={tokens.colors.surface} />} onPress={() => contact.onWhatsApp(chosen)} />
          <Button variant="secondary" style={styles.facebook} label={t('onFacebook')} icon={<Ornament name="payFacebook" width={20} height={20} color={tokens.colors.ink} />} onPress={contact.onFacebook} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 196 },
  head: { minHeight: 146 },
  pay: { marginTop: 6, maxWidth: 300 },
  list: { marginTop: 50, gap: 10 },
  note: { marginTop: 12 },
  facebook: { minHeight: 54 },
  actions: { marginTop: 20, gap: 10 },
});
