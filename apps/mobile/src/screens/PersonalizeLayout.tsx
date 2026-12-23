import React from 'react';
import { StyleSheet } from 'react-native';
import { tokens } from '@dawatlink/design-tokens';
import { AppText } from '../shared/AppText';
import { HeaderStrip } from '../shared/MaroonHeader';
import { Screen } from '../shared/Screen';
import { StepBar } from '../shared/StepBar';
import { TopBar } from '../shared/TopBar';

interface PersonalizeLayoutProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  right?: React.ReactNode;
  step: number;
  stepCaption: string;
  heading: string;
  help: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export function PersonalizeLayout(props: PersonalizeLayoutProps) {
  return (
    <Screen
      backdrop={<HeaderStrip />}
      top={
        <>
          <TopBar title={props.title} backLabel={props.backLabel} onBack={props.onBack} right={props.right} />
          <StepBar current={props.step} total={3} caption={props.stepCaption} color={tokens.colors.goldAccent} />
        </>
      }
      footer={props.footer}
    >
      <AppText accessibilityRole="header" size={26} lineHeight={30} weight="700" style={styles.heading}>{props.heading}</AppText>
      <AppText size={15} lineHeight={22} color={tokens.colors.muted} style={styles.help}>{props.help}</AppText>
      {props.children}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { marginTop: 20, letterSpacing: -0.52 },
  help: { marginTop: 6 },
});
