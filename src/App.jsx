import React, { useState } from 'react';
import { useRequests } from './hooks/useRequests';
import RequesterModule from './components/RequesterModule';
import PerformerModule from './components/PerformerModule';
import ManagerModule from './components/ManagerModule';

function App() {
  const [role, setRole] = useState('requester'); // requester, performer, manager
  const { tickets, addTicket, approveTicket, assignTicket, setETA, completeTicket } = useRequests();

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <span style={{ fontSize: '2rem' }}>🏥</span>
          <div>
            <div>HANO IT HELPDESK</div>
            <div style={{ fontSize: '0.7rem', fontWeight: '400', color: 'var(--text-muted)' }}>Hệ thống quản lý yêu cầu chuyên nghiệp</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>
              {role === 'requester' ? 'Bs. Minh (Khoa Nội)' : 
               role === 'performer' ? 'Kỹ thuật viên A' : 'Quản lý Hệ thống'}
            </p>
            <p style={{ fontSize: '0.7rem', color: 'var(--success)' }}>● Đang trực tuyến</p>
          </div>
                  <div style={{ width: '40px', height: '40px', background: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>
            {role[0].toUpperCase()}
          </div>
        </div>
      </header>

      <main className="main-content">
        {role === 'requester' && (
          <RequesterModule tickets={tickets} addTicket={addTicket} />
        )}
        {role === 'performer' && (
          <PerformerModule tickets={tickets} setETA={setETA} completeTicket={completeTicket} />
        )}
        {role === 'manager' && (
          <ManagerModule tickets={tickets} approveTicket={approveTicket} assignTicket={assignTicket} />
        )}
      </main>

      {/* Demo Role Switcher */}
      <div className="role-switcher">
        <div style={{ color: 'white', fontSize: '0.7rem', marginBottom: '0.5rem', opacity: 0.8 }}>CHẾ ĐỘ DEMO - CHỌN VAI TRÒ:</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className={role === 'requester' ? 'active' : ''} 
            onClick={() => setRole('requester')}
          >
            Đơn vị yêu cầu
          </button>
          <button 
            className={role === 'performer' ? 'active' : ''} 
            onClick={() => setRole('performer')}
          >
            Người thực hiện
          </button>
          <button 
            className={role === 'manager' ? 'active' : ''} 
            onClick={() => setRole('manager')}
          >
            Quản lý
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
