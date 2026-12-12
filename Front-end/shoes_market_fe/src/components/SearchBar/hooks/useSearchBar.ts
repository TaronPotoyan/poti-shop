import { routes } from '@/config/routes';
import { useDebounce } from '@/hooks/useDebounce';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSuggestions } from '@/hooks/queries/useProductQueries';
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useRef,
  useState,
} from 'react';

export const useSearchBar = () => {
  const [searchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(
    searchParams.get('query') ?? '',
  );
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();
  const debouncedValue = useDebounce(searchValue.trim(), 250);
  const { data: suggestions = [], isFetching } = useSuggestions(debouncedValue);

  const closeSuggestions = useCallback(() => {
    setIsFocused(false);
    setActiveIndex(-1);
  }, []);

  useClickOutside(containerRef, closeSuggestions, isFocused);

  const submitSearch = (query: string) => {
    closeSuggestions();
    const params = new URLSearchParams();
    if (query.trim()) params.set('query', query.trim());
    navigate(`${routes.catalog}?${params.toString()}`);
  };

  const selectSuggestion = (productId: string) => {
    closeSuggestions();
    setSearchValue('');
    navigate(routes.product(productId));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const activeSuggestion = suggestions[activeIndex];
    if (activeSuggestion) selectSuggestion(activeSuggestion.id);
    else submitSearch(searchValue);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, suggestions.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, -1));
    } else if (event.key === 'Escape') {
      closeSuggestions();
    }
  };

  const handleChange = (nextValue: string) => {
    setSearchValue(nextValue);
    setActiveIndex(-1);
    setIsFocused(true);
  };

  return {
    containerRef,
    searchValue,
    suggestions,
    activeIndex,
    isFetching,
    isSuggestionsOpen: isFocused && debouncedValue.length > 1,
    handleChange,
    handleSubmit,
    handleKeyDown,
    handleFocus: () => setIsFocused(true),
    clearSearch: () => handleChange(''),
    selectSuggestion,
    submitSearch,
  };
};
