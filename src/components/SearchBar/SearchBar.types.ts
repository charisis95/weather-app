export interface SearchBarProps {
  isLoading: boolean;
  onSearch: (query: string) => Promise<void>;
}
