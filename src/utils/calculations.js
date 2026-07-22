export const calculateTotalMinutes = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; 
  
  return diffDays * 24 * 60;
};

export const calculateDowntimes = (incidents, totalMinutes) => {
  if (totalMinutes === 0) {
    // Okkoma 2 decimal places walin return karanawa
    return { plannedPercentage: "0.00", unplannedPercentage: "0.00", uptimePercentage: "100.00", totalPlanned: 0, totalUnplanned: 0 };
  }
  
  let totalPlanned = 0;
  let totalUnplanned = 0;

  incidents.forEach(incident => {
    const duration = Number(incident.duration) || 0;
    if (incident.type === 'Planned') {
      totalPlanned += duration;
    } else {
      totalUnplanned += duration;
    }
  });

  // Decimal places 2kata gannawa
  const plannedPercentage = ((totalPlanned / totalMinutes) * 100).toFixed(2);
  const unplannedPercentage = ((totalUnplanned / totalMinutes) * 100).toFixed(2);
  
  let uptimePercentage = (100 - Number(unplannedPercentage)).toFixed(2);
  if (Number(uptimePercentage) < 0) uptimePercentage = "0.00";

  return {
    totalPlanned,
    totalUnplanned,
    plannedPercentage,
    unplannedPercentage,
    uptimePercentage
  };
};