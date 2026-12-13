import type { FormEvent } from 'react';

export const handleSearchSubmit = (
  event: Pick<FormEvent<HTMLFormElement>, 'preventDefault'>,
  query: string,
  onSearch: (query: string) => void
) => {
  event.preventDefault();
  onSearch(query.trim());
};
