import {
  Announcement,
  Assignment,
  Attendance,
  ChecklistItem,
  Holiday,
  InventoryItem,
  InventoryRequest,
  Location,
  MonitoringResult,
  Scope,
  Ticket,
  User,
} from './types';

// ======================= MOCK USERS =======================
export const mockUsers: User[] = [
  { id: 'u1', name: 'Admin Utama', email: 'admin@cleanpro.id', role: 'ADMIN', isActive: true, joinedAt: '2026-01-01' },
  { id: 'u2', name: 'Siti Supervisor', email: 'siti@cleanpro.id', role: 'SUPERVISOR', locationId: 'loc-b1', isActive: true, joinedAt: '2026-01-15' },
  { id: 'u3', name: 'Budi Supervisor', email: 'budi@cleanpro.id', role: 'SUPERVISOR', locationId: 'loc-b2', isActive: true, joinedAt: '2026-01-15' },
  { id: 'u4', name: 'Ahmad Petugas', email: 'ahmad@cleanpro.id', role: 'STAF', locationId: 'loc-b1', isActive: true, joinedAt: '2026-02-01' },
  { id: 'u5', name: 'Dewi Petugas', email: 'dewi@cleanpro.id', role: 'STAF', locationId: 'loc-b1', isActive: true, joinedAt: '2026-02-01' },
  { id: 'u6', name: 'Sari Petugas', email: 'sari@cleanpro.id', role: 'STAF', locationId: 'loc-b2', isActive: true, joinedAt: '2026-02-15' },
];

export const getStaffByLocation = (locationId: string) => mockUsers.filter(u => u.role === 'STAF' && u.locationId === locationId);

// ======================= MOCK LOCATIONS =======================
export const mockLocations: Location[] = [
  // Gedung A
  { id: 'loc-b1', name: 'Gedung A — Kantor Pusat', type: 'BUILDING', gpsLat: -6.2088, gpsLng: 106.8456 },
  { id: 'loc-f1-a', name: 'Lantai 1', type: 'FLOOR', parentId: 'loc-b1' },
  { id: 'loc-a1-a', name: 'Lobby Utama', type: 'AREA', parentId: 'loc-f1-a' },
  { id: 'loc-r1-a', name: 'Toilet Pria Lt. 1', type: 'ROOM', parentId: 'loc-f1-a' },
  { id: 'loc-r2-a', name: 'Toilet Wanita Lt. 1', type: 'ROOM', parentId: 'loc-f1-a' },
  { id: 'loc-f2-a', name: 'Lantai 2', type: 'FLOOR', parentId: 'loc-b1' },
  { id: 'loc-r3-a', name: 'Ruang Meeting A', type: 'ROOM', parentId: 'loc-f2-a' },
  { id: 'loc-r4-a', name: 'Ruang Meeting B', type: 'ROOM', parentId: 'loc-f2-a' },
  
  // Gedung B
  { id: 'loc-b2', name: 'Gedung B — Gudang', type: 'BUILDING', gpsLat: -6.2090, gpsLng: 106.8460 },
  { id: 'loc-f1-b', name: 'Lantai 1', type: 'FLOOR', parentId: 'loc-b2' },
  { id: 'loc-a1-b', name: 'Area Loading Dock', type: 'AREA', parentId: 'loc-f1-b' },
  { id: 'loc-r1-b', name: 'Toilet Gudang', type: 'ROOM', parentId: 'loc-f1-b' },
];

// ======================= MOCK SCOPES (LINGKUP KERJA) =======================
const clToilet: ChecklistItem[] = [
  { id: 'cl-t1', description: 'Sapu dan pel lantai', isMandatory: true },
  { id: 'cl-t2', description: 'Bersihkan wastafel & cermin', isMandatory: true },
  { id: 'cl-t3', description: 'Bersihkan kloset/urinoir', isMandatory: true },
  { id: 'cl-t4', description: 'Isi ulang sabun dan tisu', isMandatory: true },
  { id: 'cl-t5', description: 'Buang sampah & ganti pelapis', isMandatory: true },
];

const clLobby: ChecklistItem[] = [
  { id: 'cl-l1', description: 'Sapu lantai area lobby', isMandatory: true },
  { id: 'cl-l2', description: 'Pel lantai hingga kering', isMandatory: true },
  { id: 'cl-l3', description: 'Bersihkan kaca pintu masuk', isMandatory: true },
  { id: 'cl-l4', description: 'Buang sampah dan ganti kantong', isMandatory: true },
];

const clMeeting: ChecklistItem[] = [
  { id: 'cl-m1', description: 'Sapu dan pel lantai karpet/vinyl', isMandatory: true },
  { id: 'cl-m2', description: 'Lap meja meeting', isMandatory: true },
  { id: 'cl-m3', description: 'Rapihkan kursi', isMandatory: true },
  { id: 'cl-m4', description: 'Buang sampah', isMandatory: true },
];

export const mockScopes: Scope[] = [
  { id: 'scp-1', name: 'Pembersihan Toilet Pria', locationId: 'loc-r1-a', frequency: '3x/hari', checklist: clToilet, isActive: true },
  { id: 'scp-2', name: 'Pembersihan Toilet Wanita', locationId: 'loc-r2-a', frequency: '3x/hari', checklist: clToilet, isActive: true },
  { id: 'scp-3', name: 'Pembersihan Lobby (Pagi)', locationId: 'loc-a1-a', frequency: '1x/hari', checklist: clLobby, isActive: true },
  { id: 'scp-4', name: 'Pembersihan Ruang Meeting A', locationId: 'loc-r3-a', frequency: '1x/hari', checklist: clMeeting, isActive: true },
  { id: 'scp-5', name: 'Pembersihan Area Loading Dock', locationId: 'loc-a1-b', frequency: '2x/hari', checklist: clLobby, isActive: true },
];

// ======================= MOCK ASSIGNMENTS =======================
const today = new Date().toISOString().split('T')[0];

export const mockAssignments: Assignment[] = [
  { id: 'asg-1', staffId: 'u4', supervisorId: 'u2', scopeId: 'scp-1', date: today, status: 'DONE', startedAt: '08:00', completedAt: '08:45', monitoringId: 'mon-1' },
  { id: 'asg-2', staffId: 'u5', supervisorId: 'u2', scopeId: 'scp-2', date: today, status: 'DONE', startedAt: '08:15', completedAt: '09:00', monitoringId: 'mon-2' },
  { id: 'asg-3', staffId: 'u4', supervisorId: 'u2', scopeId: 'scp-3', date: today, status: 'IN_PROGRESS', startedAt: '09:15' },
  { id: 'asg-4', staffId: 'u4', supervisorId: 'u2', scopeId: 'scp-4', date: today, status: 'PENDING' },
  { id: 'asg-5', staffId: 'u6', supervisorId: 'u3', scopeId: 'scp-5', date: today, status: 'PENDING' },
];

export const mockMonitorings: MonitoringResult[] = [
  { id: 'mon-1', assignmentId: 'asg-1', completedItems: ['cl-t1', 'cl-t2', 'cl-t3', 'cl-t4', 'cl-t5'], photoUrl: '/placeholder/toilet.jpg', status: 'SUBMITTED' },
  { id: 'mon-2', assignmentId: 'asg-2', completedItems: ['cl-t1', 'cl-t2', 'cl-t3', 'cl-t4', 'cl-t5'], photoUrl: '/placeholder/toilet2.jpg', status: 'APPROVED', reviewedBy: 'u2', reviewedAt: '09:10' },
];

// ======================= MOCK ATTENDANCE =======================
export const mockAttendances: Attendance[] = [
  { id: 'att-1', userId: 'u4', date: today, checkInTime: '07:55', locationId: 'loc-b1' },
  { id: 'att-2', userId: 'u5', date: today, checkInTime: '08:10', locationId: 'loc-b1' },
  // User 6 (Sari) has not checked in yet
];

// ======================= MOCK TICKETS =======================
export const mockTickets: Ticket[] = [
  { id: 'tkt-1', title: 'AC tidak dingin di Ruang Meeting A', description: 'AC mati dan perlu perbaikan.', locationId: 'loc-r3-a', reportedBy: 'u4', assignedTo: 'u5', status: 'IN_PROGRESS', priority: 'HIGH', createdAt: '2026-03-31T10:00:00Z', updatedAt: '2026-04-01T08:00:00Z' },
  { id: 'tkt-2', title: 'Lampu toilet mati', description: 'Lampu utama di toilet pria lt 1 putus.', locationId: 'loc-r1-a', reportedBy: 'u4', status: 'OPEN', priority: 'MEDIUM', createdAt: '2026-04-01T07:30:00Z', updatedAt: '2026-04-01T07:30:00Z' },
  { id: 'tkt-3', title: 'Kebocoran atap loading dock', locationId: 'loc-a1-b', reportedBy: 'u6', status: 'RESOLVED', priority: 'URGENT', createdAt: '2026-03-30T14:00:00Z', updatedAt: '2026-03-31T16:00:00Z' },
];

// ======================= MOCK INVENTORY =======================
export const mockInventory: InventoryItem[] = [
  { id: 'inv-1', name: 'Cairan Pembersih Lantai', unit: 'Liter', stock: 15, minStock: 5 },
  { id: 'inv-2', name: 'Kantong Sampah 50L', unit: 'Pack', stock: 20, minStock: 10 },
  { id: 'inv-3', name: 'Sarung Tangan Karet', unit: 'Pasang', stock: 3, minStock: 5 }, // Alert: Low Stock
  { id: 'inv-4', name: 'Sapu Ijuk', unit: 'Buah', stock: 8, minStock: 3 },
  { id: 'inv-5', name: 'Sabun Cuci Tangan', unit: 'Liter', stock: 12, minStock: 5 },
  { id: 'inv-6', name: 'Tisu Toilet', unit: 'Roll', stock: 45, minStock: 20 },
];

export const mockRequests: InventoryRequest[] = [
  { id: 'req-1', reqNumber: 'REQ-2026-045', requestedBy: 'u4', date: today, status: 'PENDING', items: [{ itemId: 'inv-1', qty: 2 }, { itemId: 'inv-2', qty: 5 }] },
  { id: 'req-2', reqNumber: 'REQ-2026-042', requestedBy: 'u5', date: '2026-03-28', status: 'APPROVED', reviewedBy: 'u2', items: [{ itemId: 'inv-3', qty: 5 }] },
  { id: 'req-3', reqNumber: 'REQ-2026-039', requestedBy: 'u6', date: '2026-03-25', status: 'REJECTED', reviewedBy: 'u3', items: [{ itemId: 'inv-4', qty: 10 }], notes: 'Stok masih banyak di gudang B.' },
];

// ======================= MOCK OTHERS =======================
export const mockAnnouncements: Announcement[] = [
  { id: 'ann-1', title: 'Jadwal Cuci Karpet Lobby', content: 'Jadwal cuci karpet area lobby dilaksanakan hari Jumat, 4 April 2026. Harap koordinasi dengan Supervisor.', targetRole: 'ALL', targetLocationId: 'loc-b1', isActive: true, createdAt: '2026-03-30T09:00:00Z' },
  { id: 'ann-2', title: 'Penghematan Sabun Tangan', content: 'Diingatkan ke semua staf agar mengisi sabun cuci tangan sesuai takaran.', targetRole: 'STAF', isActive: true, createdAt: '2026-03-28T10:00:00Z' },
];

export const mockHolidays: Holiday[] = [
  { id: 'hol-1', date: '2026-04-10', name: 'Hari Raya Idul Fitri' },
  { id: 'hol-2', date: '2026-04-11', name: 'Cuti Bersama Idul Fitri' },
  { id: 'hol-3', date: '2026-05-01', name: 'Hari Buruh Internasional' },
];
