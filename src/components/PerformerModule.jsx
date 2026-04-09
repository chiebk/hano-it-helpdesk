import React, { useState } from 'react';

const PerformerModule = ({ tickets, setETA, completeTicket }) => {
  const [etaValue, setEtaValue] = useState({});

  const handleSetETA = (id) => {
    if (!etaValue[id]) return;
    setETA(id, etaValue[id]);
  };

  const handleComplete = (id) => {
    const resolution = prompt('Nhập kết quả xử lý:');
    if (resolution) completeTicket(id, resolution);
  };

  // Only show tickets assigned to current user (Mock: "Kỹ thuật viên A")
  const myTickets = tickets.filter(t => t.assignedTo === 'Kỹ thuật viên A');

  return (
    <div className="module-performer">
      <div className="card">
        <h2>🛠️ Nhiệm Vụ Được Phân Công</h2>
        <div style={{ marginTop: '1rem' }}>
          {myTickets.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Hiện chưa có nhiệm vụ nào được phân công cho bạn.</p>
          ) : (
            myTickets.map(t => (
              <div key={t.id} className="card" style={{ boxShadow: 'none', background: 'var(--bg-main)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ color: 'var(--primary)' }}>{t.id}: {t.title}</h3>
                    <p><strong>Nơi yêu cầu:</strong> {t.department} - {t.requester}</p>
                    <p style={{ margin: '0.5rem 0' }}>{t.description}</p>
                  </div>
                  <span className={`badge badge-${t.status}`}>
                    {t.status === 'assigned' ? 'Vừa nhận' : 'Đang xử lý'}
                  </span>
                </div>
                <hr style={{ margin: '1rem 0', borderColor: 'var(--border)' }} />
                
                {t.status === 'assigned' ? (
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <input 
                      type="text" 
                      placeholder="Dự kiến xong trong bao lâu? (VD: 30 phút, 2 giờ...)" 
                      style={{ flex: 1 }}
                      value={etaValue[t.id] || ''}
                      onChange={e => setEtaValue({...etaValue, [t.id]: e.target.value})}
                    />
                    <button className="btn btn-primary" onClick={() => handleSetETA(t.id)}>Bắt đầu & Báo thời gian</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p>🕒 Thời gian dự kiến: <strong>{t.eta}</strong></p>
                    <button className="btn btn-primary" onClick={() => handleComplete(t.id)}>Xác nhận Hoàn thành</button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformerModule;
