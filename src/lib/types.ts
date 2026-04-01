export type Role = 'ADMIN' | 'SUPERVISOR' | 'STAF';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  locationId?: string; // Tanda ini opsional untuk staf yg ditugaskan ke lokasi tertentu
  isActive: boolean;
  joinedAt: string;
};

export type Location = {
  id: string;
  name: string;
  type: 'BUILDING' | 'FLOOR' | 'AREA' | 'ROOM';
  parentId?: string | null;
  gpsLat?: number;
  gpsLng?: number;
};

export type ChecklistItem = {
  id: string;
  description: string;
  isMandatory: boolean;
};

export type Scope = {
  id: string;
  name: string;
  locationId: string;
  frequency: string; // e.g. "2x/hari"
  estimatedTime?: number;
  checklist: ChecklistItem[];
  isActive: boolean;
};

export type Assignment = {
  id: string;
  staffId: string;
  supervisorId: string;
  scopeId: string;
  date: string; // YYYY-MM-DD
  status: 'PENDING' | 'IN_PROGRESS' | 'DONE';
  startedAt?: string;
  completedAt?: string;
  monitoringId?: string;
};

export type Attendance = {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  checkInTime?: string;
  checkOutTime?: string;
  locationId?: string;
  photoUrl?: string; // Optional for mock
};

export type MonitoringResult = {
  id: string;
  assignmentId: string;
  completedItems: string[]; // List of ChecklistItem IDs
  photoUrl?: string;
  notes?: string;
  status: 'SUBMITTED' | 'APPROVED' | 'REJECTED';
  reviewedBy?: string; // Supervisor ID
  reviewedAt?: string;
};

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type Ticket = {
  id: string;
  title: string;
  description?: string;
  locationId: string;
  reportedBy: string;
  assignedTo?: string; // Staff ID
  status: TicketStatus;
  priority: TicketPriority;
  photoUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type InventoryItem = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
};

export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type InventoryRequest = {
  id: string;
  reqNumber: string;
  requestedBy: string; // Staff ID
  date: string;
  items: {
    itemId: string;
    qty: number;
  }[];
  notes?: string;
  status: RequestStatus;
  reviewedBy?: string; // Supervisor ID
  reviewedAt?: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  targetRole?: Role | 'ALL';
  targetLocationId?: string;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  status?: 'DRAFT' | 'PUBLISHED';
  isActive: boolean;
  createdAt: string;
};

export type Holiday = {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  isNational?: boolean;
};
