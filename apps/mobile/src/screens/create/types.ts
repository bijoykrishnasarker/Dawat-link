import type { AppLocale } from '../../lib/i18n';
import type { EventDraft } from '../../lib/eventDraft';

export interface StepProps {
  draft: EventDraft;
  update: (changes: Partial<EventDraft>) => void;
  locale: AppLocale;
  onBack: () => void;
  onChangeLocale?: () => void;
}
