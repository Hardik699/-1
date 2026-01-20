import React from "react";
import { Search, X } from "lucide-react";

interface FilterSearchProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchClear?: () => void;
  placeholder?: string;
  showResultsIndicator?: boolean;
  resultCount?: number;
}

/**
 * Consistent filter and search component for all pages
 */
export function FilterSearch({
  searchValue,
  onSearchChange,
  onSearchClear,
  placeholder = "Search...",
  showResultsIndicator = false,
  resultCount = 0,
}: FilterSearchProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-teal-600"></div>
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          FILTER RESULTS
        </h3>
        {showResultsIndicator && resultCount > 0 && (
          <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto">
            ({resultCount} result{resultCount !== 1 ? "s" : ""})
          </span>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-colors"
        />
        {searchValue && onSearchClear && (
          <button
            onClick={onSearchClear}
            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
            title="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
}

/**
 * Consistent filter select component
 */
export function FilterSelect({
  label,
  value,
  onChange,
  options,
  className = "",
}: FilterSelectProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-colors text-sm cursor-pointer"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
