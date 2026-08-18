export const sampleDataset = Array.from({ length: 80 }).map((_, i) => {
  const departments = ['Revenue', 'Municipal Admin', 'PWD', 'PHED', 'Social Welfare'];
  const categories = ['Revenue/Land', 'Municipal Services', 'Roads', 'Water Supply', 'Pension', 'Certificate/Documentation'];
  const statuses = ['Open', 'Pending', 'Resolved', 'Closed'];
  const priorities = ['Low', 'Medium', 'High'];
  
  const categoryIndex = i % categories.length;
  const statusIndex = i % 4 === 0 ? 0 : i % 4 === 1 ? 1 : 2; // Bias towards Resolved
  const status = statuses[statusIndex];
  
  const receivedDate = new Date(2024, 0, 1 + (i * 2));
  const resolutionDate = status === 'Resolved' || status === 'Closed' ? new Date(receivedDate.getTime() + (Math.random() * 30 * 24 * 60 * 60 * 1000)) : null;
  const today = new Date(2024, 7, 18);
  
  const daysPending = resolutionDate ? 
    Math.floor((resolutionDate.getTime() - receivedDate.getTime()) / (1000 * 3600 * 24)) :
    Math.floor((today.getTime() - receivedDate.getTime()) / (1000 * 3600 * 24));

  return {
    "Case ID": `CASE-2024-${(1000 + i).toString()}`,
    "Department": departments[i % departments.length],
    "Category": categories[categoryIndex],
    "Received Date": receivedDate.toISOString().split('T')[0],
    "Status": status,
    "Priority": priorities[i % priorities.length],
    "Assigned Officer": `Officer ${String.fromCharCode(65 + (i % 5))}`,
    "Resolution Date": resolutionDate ? resolutionDate.toISOString().split('T')[0] : '',
    "Days Pending": daysPending
  };
});
