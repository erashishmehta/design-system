import { SearchField } from '@/molecules/SearchField/SearchField';

export interface SiteHeaderProps {
  onSearch: (query: string) => void;
}

export const SiteHeader = ({ onSearch }: SiteHeaderProps) => {
  return (
    <header>
      <a href="/" aria-label="Design system home">
        Design system
      </a>
      <nav aria-label="Main navigation">
        <a href="#components">Components</a>
      </nav>
      <SearchField onSearch={onSearch} label="Search components" />
    </header>
  );
};
