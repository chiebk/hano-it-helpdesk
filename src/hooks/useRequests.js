import { useState, useEffect } from 'react';

const STORAGE_KEY = 'hano_helpdesk_tickets';

const INITIAL_DATA = [
  {
    id: 'HD-2026-0001',
    title: 'Lỗi máy in phòng Nội 1',
    requester: 'Bs. Hùng',
    department: 'Khoa Nội',
    type: 'Phần cứng',
    priority: 'Khẩn cấp',
    description: 'Máy in kẹt giấy liên tục không in được bệnh án.',
    status: 'new', // new, approved, assigned, processing, completed
    createdAt: new Date('2026-04-09T08:00:00').toISOString(),
    assignedTo: null,
    eta: null,
    history: [{ status: 'new', time: new Date('2026-04-09T08:00:00').toISOString(), note: 'Yêu cầu được tạo' }]
  }
];

export const useRequests = () => {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets]);

  const addTicket = (ticketData) => {
    const newTicket = {
      ...ticketData,
      id: `HD-2026-${String(tickets.length + 1).padStart(4, '0')}`,
      status: 'new',
      createdAt: new Date().toISOString(),
      assignedTo: null,
      eta: null,
      history: [{ status: 'new', time: new Date().toISOString(), note: 'Yêu cầu được tạo' }]
    };
    setTickets([newTicket, ...tickets]);
  };

  const updateTicket = (id, updates) => {
    setTickets(prev => prev.map(t => {
      if (t.id === id) {
        const newHistory = [...t.history];
        if (updates.status && updates.status !== t.status) {
          newHistory.push({
            status: updates.status,
            time: new Date().toISOString(),
            note: updates.note || `Chuyển trạng thái sang ${updates.status}`
          });
        }
        return { ...t, ...updates, history: newHistory };
      }
      return t;
    }));
  };

  const approveTicket = (id) => updateTicket(id, { status: 'approved', note: 'Quản lý đã phê duyệt' });

  const assignTicket = (id, staffName) => updateTicket(id, { 
    assignedTo: staffName, 
    status: 'assigned', 
    note: `Đã phân công cho ${staffName}` 
  });

  const setETA = (id, timeString) => updateTicket(id, { 
    eta: timeString, 
    status: 'processing', 
    note: `Kỹ thuật viên dự kiến hoàn thành trong: ${timeString}` 
  });

  const completeTicket = (id, resolution) => updateTicket(id, { 
    status: 'completed', 
    note: `Hoàn thành: ${resolution}` 
  });

  return { tickets, addTicket, approveTicket, assignTicket, setETA, completeTicket, updateTicket };
};
