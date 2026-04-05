import axios from "axios";
import { useState } from "react";

const inputBase =
  "w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-all duration-150";

const SOURCE_OPTIONS = ["Website", "Referral", "Social Media", "Cold Call", "Email Campaign", "Other"];

export default function AddLeadForm() {
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", source: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     const formData = new FormData(e.target);

    if (!formData.get("email") || !formData.get("phone") || !formData.get("name") || !formData.get("company") || !formData.get("source")) {
      alert("Please fill in all fields.");
    }
    const userString = sessionStorage.getItem("user");

    const user = userString ? JSON.parse(userString) : null;

    const assigned_to = user && user.role === 'admin' ? 1 : 0;

    const data = {
      email: formData.get("email"),
      phone: formData.get("phone"),
      name: formData.get("name"),
      company: formData.get("company"),
      source: formData.get("source"),
      assigned_to: assigned_to
  }

  try{
    const url = "http://localhost:5000/api/addLead"

    const res = await axios.post(url,data);
    console.log("Add lead response:", res.data);
    if (res.status === 201) {
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", company: "", source: "" });
    }
  } catch (error) {
    console.error("Error adding lead:", error);
    alert("Failed to add lead.");

  }

  };
  

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-start justify-center pt-10 px-4 transition-colors duration-200">
        <div className="w-full max-w-sm">


          {/* Form card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">

            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-5">
              Create New Lead
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className={inputBase}
                required
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className={inputBase}
              />

              {/* Phone */}
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className={inputBase}
              />

              {/* Company */}
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
                className={inputBase}
              />

              {/* Source label + select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Source
                </label>
                <div className="relative">
                  <select
                    name="source"
                    value={form.source}
                    onChange={handleChange}
                    className={`${inputBase} appearance-none pr-9 cursor-pointer`}
                  >
                    <option value="" disabled>Source</option>
                    {SOURCE_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {/* Chevron */}
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{ fontFamily: "inherit" }}
                className="mt-1 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold transition-all duration-150 cursor-pointer border-0"
              >
                Create Lead
              </button>

              {/* Success message */}
              {submitted && (
                <div className="flex items-center gap-2 text-xs text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Lead created successfully!
                </div>
              )}

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}