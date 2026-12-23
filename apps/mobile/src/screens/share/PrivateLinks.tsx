import React from 'react';
import { StyleSheet, View } from 'react-native';
import { translate, type AppLocale } from '../../lib/i18n';
import { SHARE_STRINGS } from '../../lib/strings/share';
import { GroupRow, RowGroup } from '../../shared/RowGroup';
import { TextLink } from '../../shared/TextLink';

export const INITIAL_FAMILY_TOKEN = 'k9m2x7p4q1';
const TOKEN_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function makeOpaqueBase62Token(): string {
  let out = '';
  for (let i = 0; i < 10; i++) out += TOKEN_CHARS[Math.floor(Math.random() * TOKEN_CHARS.length)];
  return out;
}

interface Props {
  locale: AppLocale;
  publicUrl: string;
  familyToken: string;
  onRenewToken: (token: string) => void;
  onCopy: (url: string) => void;
  onNotice: (message: string) => void;
}

export function PrivateLinks({ locale, publicUrl, familyToken, onRenewToken, onCopy, onNotice }: Props) {
  const t = translate(SHARE_STRINGS, locale);
  const familyUrl = `${publicUrl}?g=${familyToken}`;
  const vipUrl = `${publicUrl}?g=v4n8r2t6w3`;
  const copy = (url: string) => <TextLink label={t('copy')} onPress={() => onCopy(url)} />;

  return (
    <View style={styles.wrap}>
      <RowGroup>
        <GroupRow title={t('allGuests')} subtitle={publicUrl} trailing={copy(publicUrl)} />
        <GroupRow
          title={t('familyLink')}
          subtitle={familyUrl}
          trailing={copy(familyUrl)}
          extra={
            <View style={styles.start}>
              <TextLink
                label={t('renew')}
                onPress={() => {
                  onRenewToken(makeOpaqueBase62Token());
                  onNotice(t('rotated'));
                }}
              />
            </View>
          }
        />
        <GroupRow title={t('vipLink')} subtitle={vipUrl} trailing={copy(vipUrl)} />
      </RowGroup>
    </View>
  );
}

const styles = StyleSheet.create({ wrap: { marginTop: 12 }, start: { alignSelf: 'flex-start' } });
