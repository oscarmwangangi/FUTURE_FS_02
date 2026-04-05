import { useState } from 'react';
import NavigationBar from '../components/navigationBar';
import Table from '../components/ui/table';
import LeadDetailsPanel from '../features/LeadDetailsPanel';




function Home() {
  const [selectedLead, setSelectedLead] = useState(null);
  

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <NavigationBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-6 items-start">

          {/* Table — shrinks when panel is open */}
          <div className="flex-1 min-w-0">
            <Table onSelectLead={setSelectedLead} selectedLeadId={selectedLead?.id} />
          </div>

          {/* Right panel — slides in when a lead is selected */}
          {selectedLead && (
            <div className="w-80 shrink-0 sticky top-6">
              <LeadDetailsPanel
                lead={selectedLead}
                onClose={() => setSelectedLead(null)}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Home;