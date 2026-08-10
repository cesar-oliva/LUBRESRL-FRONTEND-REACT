import React, { useEffect, useState } from 'react';
import { VacationTimeline, RrhhHeader } from '@features/rrhh/components';
import { useVacationSummaryApi } from '@features/rrhh/apis';
import type { VacationSummaryType } from '@features/rrhh/types'; // adjust path if needed

export default function ShowVacationTripPageTimeline() {
  const { fetchVacationSummarysList } = useVacationSummaryApi();

  const [vacationSummaryData, setVacationSummaryData] = useState<
    VacationSummaryType[] | null
  >(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchVacationSummarysList();
        setVacationSummaryData(data);
      } catch (e) {
        console.error('Failed to load vacation summary:', e);
      }
    }

    loadData();
  }, [fetchVacationSummarysList]);

  if (!vacationSummaryData) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <RrhhHeader
        onAdd={() => setShowAddModal(true)}
        onUpload={() => setShowUploadModal(true)}
        onSearch={() => setShowSearchModal(true)}
      />
      <VacationTimeline data={vacationSummaryData} />
    </div>
  );
}
