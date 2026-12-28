import React from 'react';
import { StyleSheet } from 'react-native';
import { AppText } from '../../shared/AppText';
import { HeaderStrip } from '../../shared/MaroonHeader';
import { Screen } from '../../shared/Screen';
import { StepBar } from '../../shared/StepBar';
import { TopBar } from '../../shared/TopBar';

interface StepLayoutProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  right?: React.ReactNode;
  compactTop?: boolean;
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
          <TopBar title={props.title} backLabel={props.backLabel} onBack={props.onBack} right={props.right} compact={props.compactTop} />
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
