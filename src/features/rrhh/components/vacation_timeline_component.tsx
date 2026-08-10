import React, { useMemo, useState } from 'react';
import { Chart } from 'react-google-charts';
import { VacationSummaryType } from '@features/rrhh/types';

interface VacationTimelineProps {
  data: VacationSummaryType[];
}

export const VacationTimeline: React.FC<VacationTimelineProps> = ({ data }) => {
  const chartData: any[] = [
    [
      { type: 'string', id: 'Employee' },
      { type: 'string', id: 'Periodo' },
      { type: 'date', id: 'Start' },
      { type: 'date', id: 'End' },
      { role: 'tooltip', type: 'string', p: { html: true } },
    ],
  ];

  // Obtener todas las fechas para calcular rango y ancho dinámico
  const allDates = data.flatMap(
    (summary) =>
      summary.trips?.flatMap((trip) => [
        new Date(trip.start_date),
        new Date(trip.end_date),
      ]) ?? []
  );

  if (allDates.length === 0) return <div>No hay datos para mostrar</div>;

  const startRange = new Date(Math.min(...allDates.map((d) => d.getTime())));
  const endRange = new Date(Math.max(...allDates.map((d) => d.getTime())));

  // Calcular ancho total según días
  const totalDays = Math.max(
    Math.ceil(
      (endRange.getTime() - startRange.getTime()) / (1000 * 60 * 60 * 24)
    ),
    1
  );
  const widthPerDay = 20; // px por día
  const chartWidth = Math.max(totalDays * widthPerDay, 300);

  data.forEach((summary) => {
    const employeeName =
      summary.contract?.employee_name ||
      `${summary.contract?.employee?.first_name ?? ''} ${
        summary.contract?.employee?.last_name ?? ''
      }`
        .trim() ||
      'Empleado';

    summary.trips?.forEach((trip, index) => {
      const startDate = new Date(trip.start_date);
      const endDate = new Date(trip.end_date);

      chartData.push([
        employeeName,
        `${employeeName}`,
        startDate,
        endDate,
        `<div style="padding:8px; font-family:Arial; font-size:13px;">
          <b>${employeeName}</b><br/>
          <span style="color:#1a73e8;">Salida ${index + 1}</span><br/>
          Desde: ${startDate.toLocaleDateString()}<br/>
          Hasta: ${endDate.toLocaleDateString()}<br/>
          Duración: ${Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} días
        </div>`,
      ]);
    });
  });

  const [filter, setFilter] = useState('all');

  const filteredData = useMemo(() => {
    if (filter === 'all') return chartData;
    return [
      chartData[0],
      ...chartData.slice(1).filter((row) => row[0] === filter),
    ];
  }, [filter, chartData]);

  return (
    <>
      <div
        style={{
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          paddingBottom: '20px',
        }}
      >
        <div style={{ width: chartWidth }}>
          <Chart
            chartType="Timeline"
            data={filteredData}
            width={chartWidth}
            height="680px"
            options={{
              timeline: {
                colorByRowLabel: true,
                rowLabelStyle: { fontSize: 14, color: '#555' },
              },
              backgroundColor: '#f5f5f5',
              tooltip: { isHtml: true, trigger: 'focus' },
              hAxis: {
                format: 'dd/MM/yyyy',
                viewWindowMode: 'explicit',
                viewWindow: { min: startRange, max: endRange },
              },
              enableInteractivity: true,
            }}
          />
        </div>
      </div>
    </>
  );
};
