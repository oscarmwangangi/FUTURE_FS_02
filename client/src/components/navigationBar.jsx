import { useState , useEffect} from "react";
import { SparkleIcon, SunIcon, MoonIcon, LogoutIcon } from "../assets/nabBarIcons";
import AddLeadForm from "../features/addLeadForm";
import { useNavigate } from "react-router-dom";


export default function NavigationBar() {
  const [dark, setDark] = useState(() => {
  return localStorage.getItem('theme') === 'dark';
});
  const [activeTab, setActiveTab] = useState("Leads");
  const tabs = ["Leads", "Add Lead"];
  const navigate = useNavigate();

  useEffect(() => {
  if (dark) {
    document.documentElement.classList.add('dark');
    // Optional: Save to localStorage so it stays dark after refresh
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}, [dark]);
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className={dark ? "dark" : ""}>
      <nav className="bg-blue-600 dark:bg-gray-900 dark:border-b dark:border-gray-800 flex items-stretch px-5 gap-0" style={{ height: "52px" }}>

        {/* Brand */}
        <div className="flex items-center gap-2 text-white font-semibold text-sm pr-4 shrink-0">
          <span className="text-blue-200 dark:text-blue-400 flex items-center">
            <SparkleIcon />
          </span>
          Mini CRM
        </div>

        {/* Divider */}
        <div className="w-px my-3 bg-white/20 dark:bg-gray-700 mx-1 shrink-0" />

        {/* Tabs */}
        <div className="flex items-stretch ml-1">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{ background: "transparent", border: "none", fontFamily: "inherit" }}
              className={[
                "relative px-4 text-sm font-medium cursor-pointer transition-colors duration-150 whitespace-nowrap",
                activeTab === tab
                  ? "text-white"
                  : "text-white/70 dark:text-white/50 hover:text-white dark:hover:text-gray-200",
              ].join(" ")}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white dark:bg-blue-400 rounded-t-sm" />
              )}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={() => setDark(d => !d)}
            title="Toggle theme"
            style={{ fontFamily: "inherit" }}
            className="w-8 h-8 rounded-md border border-white/25 dark:border-gray-700 bg-white/10 dark:bg-gray-800 text-white/80 dark:text-gray-400 flex items-center justify-center cursor-pointer hover:bg-white/20 dark:hover:bg-gray-700 hover:border-white/40 dark:hover:text-white transition-colors duration-150"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Logout */}
          <button
            style={{ fontFamily: "inherit" }}
            className="flex items-center gap-1.5 px-3.5 h-8 rounded-md border border-white/40 dark:border-gray-700 bg-white/10 dark:bg-gray-800 text-white dark:text-gray-200 text-xs font-medium cursor-pointer hover:bg-white/20 dark:hover:bg-gray-700 hover:border-white/60 dark:hover:border-gray-600 transition-colors duration-150 whitespace-nowrap"
            onClick={handleLogout}
          >
            <LogoutIcon />
            Logout
          </button>
        </div>
      </nav>

      {/* Page body preview */}
      <div className="bg-blue-50 dark:bg-gray-950 min-h-2 px-5 py-6">
        {/* <span className="text-xs text-gray-400 dark:text-gray-600 italic">
          Active: <strong className="text-gray-500 dark:text-gray-500">{activeTab}</strong> · {dark ? "Dark mode" : "Light mode"}
        </span> */}
        {activeTab === 'Add Lead' && <AddLeadForm />}


      </div>
    </div>
  );
}