import { useState } from 'react';
import type { FormEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './SearchBar.css';
import type { SearchBarProps } from './SearchBar.types';

export function SearchBar({ isLoading, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [validationMessage, setValidationMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
      setValidationMessage('Enter at least 2 characters.');
      return;
    }

    setValidationMessage('');
    await onSearch(trimmedQuery);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} noValidate>
      <div className="search-bar-field">
        <FontAwesomeIcon className="search-bar-icon" icon={faMagnifyingGlass} aria-hidden="true" />
        <label className="search-bar-label" htmlFor="location-search">
          Search by city
        </label>
        <input
          id="location-search"
          className="search-bar-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search city..."
          autoComplete="off"
          aria-describedby={validationMessage ? 'location-search-error' : undefined}
          aria-invalid={Boolean(validationMessage)}
        />
      </div>
      <button className="search-bar-button" type="submit" disabled={isLoading}>
        {isLoading ? 'Searching…' : 'Search'}
      </button>
      {validationMessage && (
        <p className="search-bar-error" id="location-search-error" role="alert">
          {validationMessage}
        </p>
      )}
    </form>
  );
}
