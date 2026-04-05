import { useState,useEffect } from "react";
import { STATUS_STYLES } from "../components/constants/status";
import axios from "axios";

function timeAgo(date) {
  const diff = (Date.now() - new Date(date).getTime()) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

export default function LeadDetailsPanel({ lead, onClose }) {
  const [notes, setNotes] = useState(lead.notes || []);
  const [noteText, setNoteText] = useState("");
  const [notesOpen, setNotesOpen] = useState(true);

  const addNote = async () => {
    const trimmed = noteText.trim();
    if (!trimmed) return;

    const userString = sessionStorage.getItem("user")

    const user = userString ? JSON.parse(userString) : null;

    const user_id = user ? user.id : null;

    const data ={
      noteText,
      leadId: lead.id,
      user_id: user_id
    }

    try{
     const url = "http://localhost:5000/api/addNote"
      const res = await axios.post(url,data)
      console.log("Add note response:", res.data);

      if(res.data.success){
        const newNote = { 
        text: trimmed, 
        leadId: lead.id,
        created_at: new Date().toISOString() 
      };
      console.log("New note to add:", newNote);
      
      setNotes(prev => [newNote, ...prev]);
      
      setNoteText("");
      }
    }catch(err){
      console.log("error adding note: ", err)
    }
  };
  useEffect(() => {
  const fetchNotes = async () => {
    if (!lead?.id) return; // Don't fetch if there's no lead ID

    try {
      const url = `http://localhost:5000/api/getNotes/${lead.id}`;
      const res = await axios.get(url);

      if (res.data.success) {
        // Update the notes state with the data from the DB
        setNotes(res.data.notes);
      }
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  fetchNotes();
}, [lead.id]); // Dependency array: runs when lead.id changes

  const status = (lead.status || "new").toLowerCase();

  return (
    <div className="flex flex-col gap-4 h-full">

      {/* Lead Details Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Lead Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
            title="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { label: "Name", value: lead.name },
            { label: "Email", value: lead.email },
            { label: "Phone", value: lead.phone },
            { label: "Company", value: lead.company },
            { label: "Source", value: lead.source },
          ].map(({ label, value }) => value ? (
            <div key={label}>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{label}</p>
              <p className="text-sm text-gray-800 dark:text-gray-100 font-medium">{value}</p>
            </div>
          ) : null)}

          <div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5">Status</p>
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[status] || STATUS_STYLES.new}`}>
              {lead.status || "New"}
            </span>
          </div>
        </div>
      </div>

      {/* Notes Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col">

        {/* Notes header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Notes</h3>
          <button
            onClick={() => setNotesOpen(o => !o)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
          >
            <svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ transform: notesOpen ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.2s" }}
            >
              <polyline points="18 15 12 9 6 15"/>
            </svg>
          </button>
        </div>

        {notesOpen && (
          <>
            {/* Notes list */}
            <div className="overflow-y-auto px-5 py-3" style={{ maxHeight: "280px" }}>
              {notes.length === 0 ? (
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6">No notes yet.</p>
              ) : (
                <div className="flex flex-col">
                  {notes.map((note, i) => (
                    <div key={note.id} className="flex gap-3 py-3">
                      {/* Timeline dot + line */}
                      <div className="flex flex-col items-center shrink-0 mt-1">
                        <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 shrink-0" />
                        {i < notes.length - 1 && (
                          <div className="w-px bg-gray-100 dark:bg-gray-800 mt-1" style={{ minHeight: "28px", flex: 1 }} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 pb-1">
                        <p className="text-sm text-gray-700 dark:text-gray-200 leading-snug">{note.text}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{timeAgo(note.created_at)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add note */}
            <div className="px-5 pb-5 pt-2 border-t border-gray-50 dark:border-gray-800">
              <textarea
                value={noteText}
                onChange={e => setNoteText(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); addNote(); } }}
                placeholder="Add a note..."
                rows={3}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 resize-none transition-all"
              />
              <button
                onClick={addNote}
                style={{ fontFamily: "inherit", border: "none" }}
                className="mt-2 w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
              >
                Add Note
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"/>
                </svg>
              </button>
            </div>
          </>
        )}
      </div> 
    </div>
  );
}
