import React from "react";

interface TableWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Consistent table wrapper for all pages
 * Provides uniform styling across the entire application
 */
export function TableWrapper({ children, className = "" }: TableWrapperProps) {
  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden ${className}`}
    >
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function TableHeader({ children, className = "" }: TableHeaderProps) {
  return (
    <thead
      className={`bg-slate-100 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600 ${className}`}
    >
      {children}
    </thead>
  );
}

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

export function TableBody({ children, className = "" }: TableBodyProps) {
  return (
    <tbody
      className={`divide-y divide-slate-200 dark:divide-slate-700 ${className}`}
    >
      {children}
    </tbody>
  );
}

interface TableHeadCellProps {
  children: React.ReactNode;
  className?: string;
}

export function TableHeadCell({
  children,
  className = "",
}: TableHeadCellProps) {
  return (
    <th
      className={`px-6 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}

export function TableRow({ children, className = "" }: TableRowProps) {
  return (
    <tr
      className={`hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${className}`}
    >
      {children}
    </tr>
  );
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

export function TableCell({ children, className = "" }: TableCellProps) {
  return (
    <td
      className={`px-6 py-4 text-sm text-slate-900 dark:text-white ${className}`}
    >
      {children}
    </td>
  );
}
