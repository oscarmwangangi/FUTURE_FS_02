import { useState } from "react";
import useFilterLeads from '../../hooks/filterLeads';
import StatusBadge from './statusbadge';
import Avatar from './avatar';
import { STATUS_LABELS } from "../constants/status";
import StatCards from "./StatCards";

export default function Table({ onSelectLead, selectedLeadId }) {
  const { filtered, handleSort, SortIcon, Leads, search, statusFilter, setSearch, setStatusFilter } = useFilterLeads();
          const statusCounts = filtered.reduce((acc, lead) => {
          const status = lead.status || ["new", "contacted", "qualified","lost","converted"];
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        }, {});
  return (
    <div>
      {/* Page header */}
      <StatCards Leads={Leads} statusCounts={statusCounts} />


      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all"
          />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 cursor-pointer transition-all"
            style={{ fontFamily: "inherit" }}
          >
            <option value="all">All statuses</option>
            {Object.entries(STATUS_LABELS).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ tableLayout: "fixed", minWidth: "720px" }}>
            <colgroup>
              <col style={{ width: "18%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "13%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "11%" }} />
              <col style={{ width: "12%" }} />
            </colgroup>

            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {[
                  { label: "Name", field: "name" },
                  { label: "Email", field: "email" },
                  { label: "Phone", field: "phone" },
                  { label: "Company", field: "company" },
                  { label: "Source", field: "source" },
                  { label: "Status", field: "status" },
                  { label: "Created", field: "created_at" },
                ].map(({ label, field }) => (
                  <th
                    key={field}
                    onClick={() => handleSort(field)}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none transition-colors"
                  >
                    <div className="flex items-center gap-1.5">
                      {label}
                      <SortIcon field={field} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-gray-400 dark:text-gray-500">
                    No leads found.
                  </td>
                </tr>
              ) : (
                filtered.map((lead) => {
                  const isSelected = selectedLeadId === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => onSelectLead?.(isSelected ? null : lead)}
                      className={`
                        cursor-pointer transition-colors duration-100
                        ${isSelected
                          ? "bg-blue-50 dark:bg-blue-900/20 border-l-2 border-l-blue-500"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800/50 border-l-2 border-l-transparent"
                        }
                      `}
                    >
                      {/* Name + avatar */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Avatar name={lead.name} />
                          <span className={`font-medium truncate ${isSelected ? "text-blue-700 dark:text-blue-300" : "text-gray-900 dark:text-white"}`}>
                            {lead.name || "—"}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 truncate">
                        {lead.email || "—"}
                      </td>

                      {/* Phone */}
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300 truncate">
                        {lead.phone || "—"}
                      </td>

                      {/* Company */}
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300 truncate">
                        {lead.company || "—"}
                      </td>

                      {/* Source */}
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400 truncate">
                        {lead.source || "—"}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <StatusBadge status={lead.status} />
                      </td>

                      {/* Created */}
                      <td className="px-4 py-3 text-gray-400 dark:text-gray-500 text-xs whitespace-nowrap">
                        {lead.created_at
                          ? new Date(lead.created_at).toLocaleDateString("en-US", {
                              month: "short", day: "numeric", year: "numeric",
                            })
                          : "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer row count */}
        {filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400 dark:text-gray-500">
            Showing {filtered.length} of {(Leads || []).length} lead{(Leads || []).length !== 1 ? "s" : ""}
          </div>
        )}
      </div>
    </div>
  );
}