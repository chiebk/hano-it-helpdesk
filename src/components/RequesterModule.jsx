import React, { useState } from 'react';

const RequesterModule = ({ tickets, addTicket }) => {
  const [formData, setFormData] = useState({
    title: '',
    department: 'Khoa Nội',
    type: 'Phần cứng',
    priority: 'Bình thường',
    description: '',
    requester: 'Bs. Minh'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;
    addTicket(formData);
    setFormData({ ...formData, title: '', description: '' });
    alert('Đã gửi yêu cầu thành công! Vui lòng chờ quản lý phê duyệt.');
  };

  return (
    <div className="module-requester">
      <div className="card">
        <h2>🏥 Gửi Yêu Cầu Hỗ Trợ Mới</h2>
        <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label>Tiêu đề sự cố</label>
            <input 
              type="text" 
              placeholder="Ví dụ: Lỗi HIS không đăng nhập được..." 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Khoa / Phòng ban</label>
              <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                <option>Khoa Nội</option>
                <option>Khoa Ngoại</option>
                <option>Khoa Sản</option>
                <option>Khoa Nhi</option>
                <option>Phòng Xét nghiệm</option>
              </select>
            </div>
            <div className="form-group">
              <label>Mức độ ưu tiên</label>
              <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
                <option>Bình thường</option>
                <option>Khẩn cấp</option>
                <option>Rất khẩn cấp</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Mô tả chi tiết</label>
            <textarea 
              rows="3" 
              placeholder="Mô tả cụ thể tình trạng lỗi..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Gửi Yêu Cầu</button>
        </form>
      </div>

      <div className="card">
        <h2>📋 Danh sách Yêu Cầu Của Bạn</h2>
        <table className="ticket-table" style={{ marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tiêu đề</th>
              <th>Trạng thái</th>
              <th>Thời gian dự kiến</th>
            </tr>
          </thead>
          <tbody>
            {tickets.filter(t => t.requester === 'Bs. Minh' || t.id === 'HD-2026-0001').map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>
                  <span className={`badge badge-${t.status}`}>
                    {t.status === 'new' ? 'Chờ duyệt' : 
                     t.status === 'approved' ? 'Đã duyệt' :
                     t.status === 'assigned' ? 'Đã phân công' :
                     t.status === 'processing' ? 'Đang xử lý' : 'Hoàn thành'}
                  </span>
                </td>
                <td>{t.eta || '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequesterModule;
