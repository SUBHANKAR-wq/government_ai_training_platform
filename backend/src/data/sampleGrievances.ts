import { Complaint } from '../types';

export const sampleGrievances: Complaint[] = [
  {
    id: "GR-001",
    text: "The main approach road in Berhampur Ward No. 12 has been completely damaged due to recent heavy rains. Large potholes have formed making it impossible for two-wheelers to pass safely. Requesting immediate repair.",
    dateReceived: "2024-08-10",
    location: "Berhampur Ward No. 12"
  },
  {
    id: "GR-002",
    text: "I am an 82-year-old widow. My old age pension has not been credited to my bank account for the last three months. I have submitted my life certificate in June but still no payment has been received.",
    dateReceived: "2024-08-12",
    location: "Chhatrapur"
  },
  {
    id: "GR-003",
    text: "Applied for land record mutation (Khata No. 452/B) two months ago. The RI has completed the field verification but the Tahasildar's approval is still pending on the portal.",
    dateReceived: "2024-08-05",
    location: "Hinjilicut Tahasil"
  },
  {
    id: "GR-004",
    text: "There has been no municipal water supply in Gandhi Nagar Colony for the past four days. The entire neighborhood is relying on private tankers. Please restore the supply immediately.",
    dateReceived: "2024-08-15",
    location: "Gandhi Nagar Colony"
  },
  {
    id: "GR-005",
    text: "My son needs an income certificate for his college admission scholarship. We applied online three weeks ago but the application status still shows 'Pending at Revenue Inspector'. The college deadline is approaching fast.",
    dateReceived: "2024-08-14",
    location: "Kabisuryanagar"
  }
];
