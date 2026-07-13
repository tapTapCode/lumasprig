import type { Locale } from '@/lib/i18n';
import LocaleSwitch from './LocaleSwitch';

interface AppHeaderProps {
  locale: Locale;
  homeLabel?: string;
}

export default function AppHeader({ locale, homeLabel }: AppHeaderProps) {
  return (
    <header className="header">
      <a className="brand" href={`/?l=${locale}`} aria-label={homeLabel}>
        <span aria-hidden="true">✦</span>
        LumaSprig
      </a>
      <LocaleSwitch />
    </header>
  );
}
