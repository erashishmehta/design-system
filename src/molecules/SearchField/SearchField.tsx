import { useState } from 'react';
import TextField from '@mui/material/TextField';
import { Button } from '@/atoms/Button/Button';
import { handleSearchSubmit } from './utils';

export interface SearchFieldProps {
  onSearch: (query: string) => void;
  label?: string;
}

export const SearchField = ({
  onSearch,
  label = 'Search'
}: SearchFieldProps) => {
  const [query, setQuery] = useState('');

  return (
    <form
      role="search"
      onSubmit={(event) => handleSearchSubmit(event, query, onSearch)}
    >
      <TextField
        label={label}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        size="small"
      />
      <Button type="submit" variant="contained">
        Search
      </Button>
    </form>
  );
};
