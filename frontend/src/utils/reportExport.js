// Downloadable CSV, PDF, and JSON recovery report generators.
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportRecoveryCSV(passengers) {
  const headers = [
    'Passenger ID', 'Name', 'Booking Ref', 'Flight', 'Route', 'Connecting Flight',
    'Scheduled Departure', 'Effective Buffer (min)', 'Status', 'Risk Score',
    'Risk Level', 'Assistance Required', 'Assistance Status', 'Approved Demo Rebooking',
  ];
  const rows = passengers.map((p) => [
    p.id,
    p.name,
    p.bookingRef,
    p.flightNumber,
    `${p.origin}-${p.destination}`,
    p.connectingFlight || 'Direct',
    p.scheduledDeparture,
    p.effectiveBuffer !== null && p.effectiveBuffer !== undefined ? p.effectiveBuffer : 'N/A',
    p.status,
    p.riskScore,
    p.riskLevel,
    p.assistanceRequired,
    p.assistanceStatus,
    p.approvedRebookingFlight || 'None',
  ]);
  const csv = [headers, ...rows]
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `aeronexus-recovery-report-${dateSlug()}.csv`);
}

export function exportRecoveryPDF({ summary, passengers, assistance, notifications, coordinatorRecommendation }) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  doc.setFillColor(6, 13, 31);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 86, 'F');
  doc.setTextColor(0, 229, 255);
  doc.setFontSize(20);
  doc.text('AeroNexus — AI Passenger Recovery Report', 40, 38);
  doc.setTextColor(203, 213, 225);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}  |  SIMULATED DEMO DATA — HUMAN APPROVAL REQUIRED`, 40, 58);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.text('1. Executive Disruption Summary', 40, 114);

  autoTable(doc, {
    startY: 124,
    theme: 'grid',
    headStyles: { fillColor: [15, 28, 58], textColor: [224, 242, 254] },
    head: [['Metric', 'Count', 'Metric', 'Count']],
    body: [
      ['Total Passengers', String(summary.totalPassengers), 'Affected Passengers', String(summary.affectedPassengers)],
      ['Critical Risk', String(summary.criticalRisk), 'High Risk', String(summary.highRisk)],
      ['Missed Connection Risks', String(summary.missedConnections), 'Assisted / Rebooked (Demo)', String(summary.assistedCount)],
      ['Pending Assistance', String(summary.pendingAssistance), 'Notifications Queued', String(notifications.length)],
    ],
  });

  let y = doc.lastAutoTable.finalY + 22;
  doc.setFontSize(12);
  doc.text('2. AI Coordinator Recovery Recommendation', 40, y);
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const splitRec = doc.splitTextToSize(
    coordinatorRecommendation || 'Run AI Analysis in the Control Room to generate a unified recommendation.',
    515
  );
  doc.text(splitRec, 40, y + 16);
  y += 28 + splitRec.length * 12;

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.text('3. Critical & High-Risk Passengers', 40, y);

  const highRisk = passengers
    .filter((p) => p.riskLevel === 'CRITICAL' || p.riskLevel === 'HIGH')
    .sort((a, b) => b.riskScore - a.riskScore);

  autoTable(doc, {
    startY: y + 10,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [14, 116, 144] },
    head: [['ID', 'Passenger', 'Flight', 'Conn.', 'Buffer', 'Score', 'Level', 'Status']],
    body: (highRisk.length ? highRisk : passengers.slice(0, 6)).map((p) => [
      p.id,
      p.name,
      p.flightNumber,
      p.connectingFlight || 'Direct',
      p.effectiveBuffer !== null ? `${p.effectiveBuffer}m` : 'N/A',
      String(p.riskScore),
      p.riskLevel,
      p.approvedRebookingFlight ? `Demo → ${p.approvedRebookingFlight}` : p.status,
    ]),
  });

  y = doc.lastAutoTable.finalY + 22;
  if (y > 680) {
    doc.addPage();
    y = 48;
  }

  doc.setFontSize(12);
  doc.text('4. Active Assistance Requests', 40, y);
  autoTable(doc, {
    startY: y + 10,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [30, 58, 138] },
    head: [['ID', 'Passenger', 'Category', 'Priority', 'Assigned Team', 'Status']],
    body: assistance.slice(0, 12).map((a) => [
      a.id, a.passengerName, a.category, a.priority, a.assignedTeam, a.status,
    ]),
  });

  doc.save(`aeronexus-recovery-report-${dateSlug()}.pdf`);
}

export function exportRecoveryJSON(payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `aeronexus-recovery-snapshot-${dateSlug()}.json`);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function dateSlug() {
  return new Date().toISOString().slice(0, 10);
}
