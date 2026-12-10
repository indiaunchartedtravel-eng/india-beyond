// Curated image pool for customer-facing travel cards. Each card receives a distinct photo within its listing.
const photoIds = [
  "1509316785289-025f5b846b35",
  "1599661046827-dacff0c0f09a",
  "1558618666-fcd25c85cd64",
  "1577083552431-6e5fd01aa342",
  "1547592180-85f173990554",
  "1545389336-cf090694435e",
  "1561361513-2d000a50f0dc",
  "1561731216-c3a4d99437d5",
  "1506126613408-eca07ce68773",
  "1540555700478-4be289fbeeef",
  "1544161515-4ab6ce6db874",
  "1519823551278-64ac92734fb1",
  "1515377905703-c4788e51af15",
  "1599447292180-45fd84092ef4",
  "1524492412937-b28074a5d7da",
  "1477587458883-47145ed94245",
  "1602216056096-3b40cc0c9944",
  "1564507592333-c60657eea523",
  "1519681393784-d120267933ba",
  "1512343879784-a960bf40e7f2",
  "1473448912268-2022ce9509d8",
  "1511895426328-dc8714191300",
  "1544367567-0f2fcb009e0b",
  "1598434192043-71111c1c7c48",
  "1595815771614-ade9d652a65d",
  "1566837497312-7be7830ae9b1",
  "1549317661-bd32c8ce0db2",
  "1558981806-ec527fa84c39"
] as const;

export function uniqueTravelPhoto(index: number, width = 1200): string {
  const safeIndex = ((index % photoIds.length) + photoIds.length) % photoIds.length;
  return `https://images.unsplash.com/photo-${photoIds[safeIndex]}?auto=format&fit=crop&w=${width}&q=85`;
}
