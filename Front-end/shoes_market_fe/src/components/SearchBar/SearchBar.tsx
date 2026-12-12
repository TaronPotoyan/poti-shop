import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { useSearchBar } from './hooks/useSearchBar';
import { formatCoins } from '@/helpers/formatCoins';
import { CloseIcon, SearchIcon } from '@/components/Icons/Icons';
import { SearchSuggestionSkeleton } from '@/components/Skeleton/Skeleton';

export const SearchBar = () => {
  const {
    activeIndex,
    clearSearch,
    containerRef,
    handleChange,
    handleFocus,
    handleKeyDown,
    handleSubmit,
    isFetching,
    isSuggestionsOpen,
    selectSuggestion,
    submitSearch,
    suggestions,
    searchValue,
  } = useSearchBar();
  const { t } = useTranslation();

  return (
    <form
      ref={containerRef}
      role="search"
      onSubmit={handleSubmit}
      className="relative w-full max-w-2xl"
    >
      <div className="flex h-11 items-center gap-2.5 rounded-2xl border border-line bg-surface-muted/60 pr-1.5 pl-3.5 transition-[border-color,box-shadow,background-color] focus-within:border-brand/60 focus-within:bg-surface focus-within:shadow-[0_0_0_4px_rgb(255_105_180/0.12)] md:rounded-full md:pl-5">
        <SearchIcon
          size={18}
          className="shrink-0 text-content-muted md:hidden"
        />
        <input
          type="search"
          value={searchValue}
          onChange={(event) => handleChange(event.target.value)}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder={t('search.placeholder')}
          aria-label={t('search.ariaLabel')}
          aria-expanded={isSuggestionsOpen}
          aria-controls="search-suggestions"
          aria-autocomplete="list"
          role="combobox"
          enterKeyHint="search"
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-content-muted/70 md:text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        {searchValue && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label={t('search.clear')}
            className="flex size-8 items-center justify-center rounded-full text-content-muted transition-colors hover:bg-line/60 hover:text-content"
          >
            <CloseIcon size={16} />
          </button>
        )}
        <button
          type="submit"
          aria-label={t('search.submit')}
          className="hidden size-8 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover md:flex"
        >
          <SearchIcon size={18} strokeWidth={2.2} />
        </button>
      </div>

      {isSuggestionsOpen && (
        <div
          id="search-suggestions"
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-[70dvh] animate-fade-in overflow-y-auto border border-line bg-surface shadow-xl"
        >
          {isFetching && !suggestions.length ? (
            <div className="py-1.5">
              {Array.from({ length: 3 }, (_, index) => (
                <SearchSuggestionSkeleton key={index} />
              ))}
            </div>
          ) : suggestions.length ? (
            <>
              {suggestions.map((product, index) => (
                <button
                  type="button"
                  key={product.id}
                  role="option"
                  aria-selected={index === activeIndex}
                  onClick={() => selectSuggestion(product.id)}
                  className={cn(
                    'flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-surface-muted',
                    index === activeIndex && 'bg-surface-muted',
                  )}
                >
                  <img
                    src={product.images[0]}
                    alt=""
                    className="size-12 shrink-0 object-cover"
                  />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[11px] font-bold tracking-wider text-content-muted uppercase">
                      {product.brand}
                    </span>
                    <span className="truncate text-sm">{product.name}</span>
                  </span>
                  <span className="text-sm font-bold">
                    {formatCoins(product.price)}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => submitSearch(searchValue)}
                className="w-full border-t border-line px-4 py-3 text-left text-xs font-bold tracking-wider text-brand uppercase hover:bg-surface-muted"
              >
                {t('search.seeAll', { query: searchValue })}
              </button>
            </>
          ) : (
            <p className="p-5 text-sm text-content-muted">
              {t('search.noMatches', { query: searchValue })}
            </p>
          )}
        </div>
      )}
    </form>
  );
};
