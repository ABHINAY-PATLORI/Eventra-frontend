import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowPathIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
  ScaleIcon,
  ShieldCheckIcon,
  WalletIcon,
} from '@heroicons/react/24/outline';
import { fetchCollection } from '../services/api';
import { BudgetItem } from '../types';

const asCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const numberValue = (...values: Array<number | string | undefined>) => {
  for (const value of values) {
    const parsed = Number(value);
    if (!Number.isNaN(parsed) && parsed !== 0) {
      return parsed;
    }
  }

  return Number(values.find((value) => Number(value) === 0) || 0);
};

const budgetCards = [
  {
    key: 'allocated',
    label: 'Allocated',
    accent: 'from-cyan-500 via-sky-500 to-blue-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(14,165,233,0.95)]',
    icon: BanknotesIcon,
  },
  {
    key: 'spent',
    label: 'Spent',
    accent: 'from-rose-500 via-orange-500 to-amber-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(249,115,22,0.95)]',
    icon: WalletIcon,
  },
  {
    key: 'remaining',
    label: 'Remaining',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(16,185,129,0.95)]',
    icon: ShieldCheckIcon,
  },
] as const;

const BudgetPage = () => {
  const [items, setItems] = useState([] as BudgetItem[]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBudget = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = (await fetchCollection(['/budgets', '/budget'], 'Budget')) as BudgetItem[];
      setItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load budget.');
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBudget();
  }, [loadBudget]);

  const totals = useMemo(() => {
    return items.reduce(
      (summary, item) => {
        const allocated = numberValue(item.allocated, item.amount);
        const spent = numberValue(item.spent);
        const remaining = numberValue(item.remaining, allocated - spent);

        return {
          allocated: summary.allocated + allocated,
          spent: summary.spent + spent,
          remaining: summary.remaining + remaining,
        };
      },
      { allocated: 0, spent: 0, remaining: 0 }
    );
  }, [items]);

  return (
    <section className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {budgetCards.map((card) => (
          <article key={card.key} className={`relative overflow-hidden rounded-[30px] bg-gradient-to-br ${card.accent} p-[1px] ${card.glow}`}>
            <div className="rounded-[29px] bg-slate-950/90 p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white/70">{card.label}</p>
                  <p className="mt-6 text-4xl font-semibold tracking-tight">{asCurrency(totals[card.key])}</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <card.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.8fr)]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Budget Console</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Budget breakdown</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Compare allocations, spending, and remaining runway in one finance-friendly dashboard table.</p>
            </div>
            <button
              onClick={loadBudget}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reload budget
            </button>
          </div>

          {loading ? <p className="mt-6 text-sm text-slate-500">Loading budget data from `/budgets`...</p> : null}
          {!loading && error ? (
            <div className="mt-6 rounded-[28px] border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 text-amber-950">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-amber-100 p-2">
                  <ExclamationTriangleIcon className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-semibold">Budget data is unavailable</p>
                  <p className="mt-1 text-sm leading-6 text-amber-900/80">{error}</p>
                </div>
              </div>
            </div>
          ) : null}
          {!loading && !error && items.length === 0 ? <p className="mt-6 text-sm text-slate-500">No budget data was returned by the backend.</p> : null}

          {!loading && !error && items.length > 0 ? (
            <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr className="text-left text-sm text-slate-500">
                      <th className="px-5 py-4 font-medium">Category</th>
                      <th className="px-5 py-4 font-medium">Allocated</th>
                      <th className="px-5 py-4 font-medium">Spent</th>
                      <th className="px-5 py-4 font-medium">Remaining</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {items.map((item) => {
                      const allocated = numberValue(item.allocated, item.amount);
                      const spent = numberValue(item.spent);
                      const remaining = numberValue(item.remaining, allocated - spent);

                      return (
                        <tr key={item.id} className="text-sm text-slate-700">
                          <td className="px-5 py-4 font-semibold text-slate-950">{item.category || item.title || 'Uncategorized'}</td>
                          <td className="px-5 py-4">{asCurrency(allocated)}</td>
                          <td className="px-5 py-4">{asCurrency(spent)}</td>
                          <td className="px-5 py-4">{asCurrency(remaining)}</td>
                          <td className="px-5 py-4">
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                              {item.status || 'Open'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_32px_100px_-48px_rgba(15,23,42,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Finance Summary</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Budget visibility without clutter</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">The layout keeps high-signal financial metrics prominent, while the table remains easy to scan for category-level review.</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                <ScaleIcon className="h-4 w-4" />
                Best use
              </p>
              <p className="mt-2 text-sm font-semibold text-white">Review this page before approvals so expense status and remaining runway are visible together.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">API Source</p>
            <p className="mt-3 text-lg font-semibold text-slate-950">`/api/budgets` or `/api/budget`</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">The view gracefully supports either backend route while preserving the same visual treatment.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default BudgetPage;
