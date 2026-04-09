import React from 'react';

const ManagerModule = ({ tickets, approveTicket, assignTicket }) => {
  const stats = {
    total: tickets.length,
    new: tickets.filter(t => t.status === 'new').length,
    processing: tickets.filter(t => t.status === 'processing' || t.status === 'assigned').length,
    completed: tickets.filter(t => t.status === 'completed').length
  };

  const handleAssign = (id) => {
    const staff = prompt('Nhập tên nhân viên thực hiện (VD: Kỹ thuật viên A, B...):', 'Kỹ thuật viên A');
    if (staff) assignTicket(id, staff);
  };

  return (
    <div className="module-manager">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng yêu cầu</p>
          <h2 style={{ fontSize: '2rem' }}>{stats.total}</h2>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center', borderLeft: '4px solid var(--warning)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Chờ duyệt</p>
          <h2 style={{ fontSize: '2rem', color: 'var(--warning)' }}>{stats.new}</h2>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center', borderLeft: '4px solid var(--primary)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Đang xử lý</p>
          <h2 style={{ fontSize: '2rem', color: 'var(--primary)' }}>{stats.processing}</h2>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center', borderLeft: '4px solid var(--success)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Đã xong</p>
          <h2 style={{ fontSize: '2rem', color: 'var(--success)' }}>{stats.completed}</h2>
        </div>
      </div>

      <div className="card">
        <h2>📊 Quản lý và Điều phối Yêu cầu</h2>
        <table className="ticket-table" style={{ marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tiêu đề</th>
              <th>Phòng ban</th>
              <th>Trạng thái</th>
              <th>Thực hiện</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>{t.department}</td>
                <td>
                  <span className={`badge badge-${t.status}`}>
                    {t.status === 'new' ? 'Chờ duyệt' : 
                     t.status === 'approved' ? 'Đã duyệt' :
                     t.status === 'assigned' ? 'Đã phân công' :
                     t.status === 'processing' ? 'Đang xử lý' : 'Hoàn thành'}
                  </span>
                </td>
                <td>{t.assignedTo || '--'}</td>
                <td>
                  {t.status === 'new' && (
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }} onClick={() => approveTicket(t.id)}>Duyệt</button>
                  )}
                  {t.status === 'approved' && (
                    <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem' }} onClick={() => handleAssign(t.id)}>Phân công</button>
                  )}
                  {t.status === 'completed' && (
                    <span style={{ color: 'var(--success)', fontSize: '0.9rem' }}>✅ Đã xong</span>
                  )}
                  {(t.status === 'assigned' || t.status === 'processing') && (
                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>⚙️ Đang chạy</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagerModule;
