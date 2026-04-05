import { useState, useMemo } from "react"; // Added useMemo
import { useLeads } from "./fetchLeads";

export default function useFilterLeads() {
  const { Leads } = useLeads();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  // Wrap in useMemo for performance
  const filtered = useMemo(() => {
    return (Leads || [])
      .filter(lead => {
        const q = search.toLowerCase();
        const matchSearch =
          !q ||
          lead.name?.toLowerCase().includes(q) ||
          lead.email?.toLowerCase().includes(q) ||
          lead.company?.toLowerCase().includes(q) ||
          lead.phone?.toLowerCase().includes(q);
        
        const matchStatus =
          statusFilter === "all" || (lead.status || "new").toLowerCase() === statusFilter.toLowerCase();
        
        return matchSearch && matchStatus;
      })
      .sort((a, b) => {
        if (!sortField) return 0;
        const va = String(a[sortField] || "").toLowerCase();
        const vb = String(b[sortField] || "").toLowerCase();
        return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
      });
  }, [Leads, search, statusFilter, sortField, sortDir]); // Only re-run when these change

    const SortIcon = ({ field }) => {
    if (sortField !== field) return (
      <svg className="w-3 h-3 text-gray-300 dark:text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
      </svg>
    );
    return sortDir === "asc" ? (
      <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 15l7-7 7 7"/>
      </svg>
    ) : (
      <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M19 9l-7 7-7-7"/>
      </svg>
    );
  };

  return {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortField,
    sortDir,
    Leads,
    handleSort,
    filtered,
    SortIcon,
  };
}