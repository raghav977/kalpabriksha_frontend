'use client';

import { ReactNode, useState } from 'react';
import Link from 'next/link';
import Pagination from './Pagination';
import { Eye, EyeOff, Inbox, Pencil, Trash2 } from 'lucide-react';
import { ConfirmModal } from './UIComponents';

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T extends { id: number }> {
  data: T[];
  columns: Column<T>[];
  isLoading?: boolean;
  emptyMessage?: string;
  emptyAction?: { href: string; label: string };
  onDelete?: (id: number) => void;
  editHref?: (item: T) => string;
  viewHref?: (item: T) => string;
  viewResponseHref?: (item: T) => string;
  onMarkAsRead?: (id: number) => void;
  isDeleting?: boolean;
  pagination?: {
    page: number;
    pages: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
    onLimitChange?: (limit: number) => void;
  } | null;
}

export function DataTable<T extends { id: number }>({
  data,
  columns,
  isLoading,
  emptyMessage = 'No items found',
  emptyAction,
  onDelete,
  editHref,
  viewHref,
  viewResponseHref,
  onMarkAsRead,
  isDeleting,
  pagination,
}: DataTableProps<T>) {
  const [confirmId, setConfirmId] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-neutral-200 p-8">
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="h-10 w-10 bg-neutral-100 rounded-lg animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-48 bg-neutral-100 rounded animate-pulse" />
                <div className="h-3 w-24 bg-neutral-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-neutral-200 p-12 text-center">
        <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Inbox className="w-5 h-5 text-neutral-400" />
        </div>
        <p className="text-neutral-500 mb-3">{emptyMessage}</p>
        {emptyAction && (
          <Link href={emptyAction.href} className="text-sm font-medium text-neutral-900 hover:underline">
            {emptyAction.label} →
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neutral-200 bg-neutral-50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`text-left px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
            {(viewHref || editHref || onDelete || viewResponseHref) && (
              <th className="text-right px-6 py-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-neutral-50 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className={`px-6 py-4 ${col.className || ''}`}>
                  {col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
              {(editHref || onDelete || viewResponseHref) && (
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-1">
                    {viewResponseHref && (
                      <Link
                        href={viewResponseHref(item)}
                        className="px-3 py-1.5 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        Response
                      </Link>
                    )}
                    {viewHref && (
                      <Link
                        href={viewHref(item)}
                        className="px-3 py-1.5 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
                      >
                        View
                      </Link>
                    )}
                    {editHref && (
                      <Link
                        href={editHref(item)}
                        className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                        title="Edit"
                        aria-label="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                    )}
                    {onMarkAsRead && (
                      <button
                        onClick={() => onMarkAsRead(item.id)}
                        className="px-3 py-1.5 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors flex items-center gap-1"
                        title="Mark as read"
                      >
                        <EyeOff className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => setConfirmId(item.id)}
                        disabled={isDeleting}
                        className="p-2 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {pagination && pagination.pages > 1 && (
        <div className="p-4 border-t border-neutral-200">
          <Pagination
            page={pagination.page}
            pages={pagination.pages}
            total={pagination.total}
            limit={pagination.limit}
            onPageChange={pagination.onPageChange}
            onLimitChange={pagination.onLimitChange}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={confirmId !== null}
        title="Delete this item?"
        message="It will be removed from the website. This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => {
          if (confirmId !== null) onDelete?.(confirmId);
          setConfirmId(null);
        }}
        onCancel={() => setConfirmId(null)}
      />
    </div>
  );
}

// Status Badge Component
interface StatusBadgeProps {
  status: string;
  variant?: 'success' | 'warning' | 'info' | 'default';
}

const variantStyles = {
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  warning: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  info: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  default: 'bg-neutral-100 text-neutral-600 ring-neutral-500/20',
};

export function StatusBadge({ status, variant = 'default' }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center text-xs px-2.5 py-1 rounded-full font-medium capitalize ring-1 ring-inset ${variantStyles[variant]}`}>
      {status}
    </span>
  );
}

// Get status variant helper
export function getStatusVariant(status: string): StatusBadgeProps['variant'] {
  switch (status.toLowerCase()) {
    case 'active':
    case 'completed':
    case 'published':
    case 'replied':
      return 'success';
    case 'draft':
    case 'pending':
    case 'upcoming':
      return 'warning';
    case 'ongoing':
    case 'new':
      return 'info';
    default:
      return 'default';
  }
}
