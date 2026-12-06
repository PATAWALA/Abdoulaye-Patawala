'use client';

import React from 'react';
import { btnDanger, btnOutline } from './ui';

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
}

function cell<T>(col: Column<T>, item: T) {
  return col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? '');
}

function DataTable<T extends { id: number | string }>({ columns, data, onEdit, onDelete }: DataTableProps<T>) {
  const hasActions = Boolean(onEdit || onDelete);

  if (data.length === 0) {
    return <p className="border-t border-ink py-12 text-ink-2">Rien pour le moment.</p>;
  }

  const actions = (item: T) =>
    hasActions && (
      <div className="flex gap-2">
        {onEdit && (
          <button type="button" onClick={() => onEdit(item)} className={btnOutline}>
            Modifier
          </button>
        )}
        {onDelete && (
          <button type="button" onClick={() => onDelete(item)} className={btnDanger}>
            Supprimer
          </button>
        )}
      </div>
    );

  return (
    <>
      {/* Mobile : une fiche par ligne */}
      <ul className="border-t border-ink md:hidden">
        {data.map((item) => (
          <li key={item.id} className="border-b border-rule py-5">
            <dl className="space-y-3">
              {columns.map((col, i) => (
                <div key={col.key}>
                  <dt className="label mb-0.5">{col.header}</dt>
                  <dd className={i === 0 ? 'text-lg font-semibold' : ''}>{cell(col, item)}</dd>
                </div>
              ))}
            </dl>
            {hasActions && <div className="mt-4">{actions(item)}</div>}
          </li>
        ))}
      </ul>

      {/* Desktop : tableau */}
      <table className="hidden w-full border-collapse text-left md:table">
        <thead>
          <tr className="border-t border-ink">
            {columns.map((col) => (
              <th key={col.key} scope="col" className="label px-3 py-4 font-normal first:pl-0">
                {col.header}
              </th>
            ))}
            {hasActions && <th scope="col" className="w-[1%] px-3 py-4"><span className="sr-only">Actions</span></th>}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-t border-rule transition-colors hover:bg-paper-2">
              {columns.map((col, i) => (
                <td key={col.key} className={`px-3 py-4 first:pl-0 ${i === 0 ? 'font-semibold' : 'text-ink-2'}`}>
                  {cell(col, item)}
                </td>
              ))}
              {hasActions && <td className="whitespace-nowrap px-3 py-3 last:pr-0">{actions(item)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default DataTable;
