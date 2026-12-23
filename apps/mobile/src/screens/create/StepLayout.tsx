import React from 'react';
import { StyleSheet } from 'react-native';
import type { AppLocale } from '../../lib/i18n';
import { AppText } from '../../shared/AppText';
import { HeaderStrip } from '../../shared/MaroonHeader';
import { Screen } from '../../shared/Screen';
import { StepBar } from '../../shared/StepBar';
import { TextLink } from '../../shared/TextLink';
import { TopBar } from '../../shared/TopBar';

interface StepLayoutProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  locale: AppLocale;
  onChangeLocale?: () => void;
  step?: number;
  stepCaption?: string;
  heading?: string;
  backdrop?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function StepLayout(props: StepLayoutProps) {
  return (
    <Screen
      backdrop={<><HeaderStrip />{props.backdrop}</>}
      top={
        <>
          <TopBar title={props.title} backLabel={props.backLabel} onBack={props.onBack} right={props.onChangeLocale && <TextLink label={props.locale === 'en' ? 'বাংলা' : 'EN'} onPress={props.onChangeLocale} />} />
          {props.step ? <StepBar current={props.step} total={3} caption={props.stepCaption ?? ''} /> : null}
        </>
      }
      footer={props.footer}
    >
      {props.heading ? <AppText accessibilityRole="header" size={26} lineHeight={30} weight="700" style={styles.heading}>{props.heading}</AppText> : null}
      {props.children}
    </Screen>
  );
}

const styles = StyleSheet.create({ heading: { marginTop: 20, letterSpacing: -0.52 } });
