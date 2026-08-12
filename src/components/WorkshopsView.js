import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

const WorkshopsView = () => {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reservedIds, setReservedIds] = useState([]);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const fetchWorkshops = async () => {
    try {
      setLoading(true);
      const data = await api.getWorkshops();
      setWorkshops(data);
    } catch (err) {
      setError(err.message || 'Failed to load workshop schedules.');
    } finally {
      setLoading(false);
    }
  };

  const handleReserveSeat = (workshopId, title) => {
    if (!reservedIds.includes(workshopId)) {
      setReservedIds([...reservedIds, workshopId]);
      setNotification(`Seat reserved for "${title}"! Calendar invitation dispatched to your registered email.`);
      setTimeout(() => {
        setNotification('');
      }, 5000);
    }
  };

  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <div className="hero-pill" style={{ marginBottom: '12px' }}>
            <Calendar size={14} />
            <span>Interactive Labs • Live Schedule</span>
          </div>
          <h1 className="section-title">Upcoming Live Workshops</h1>
          <p className="section-desc">
            Participate in real-time interactive technical masterclasses led by industry pioneers.
          </p>
        </div>

        {/* Global Toast Notification */}
        {notification && (
          <div className="success-alert" style={{ marginBottom: '24px', padding: '14px 20px', fontSize: '0.95rem' }}>
            <CheckCircle2 size={20} />
            <span>{notification}</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="error-alert" style={{ marginBottom: '24px' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Workshops List */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  height: '140px',
                  opacity: 0.6
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {workshops.map((w) => {
              const isReserved = reservedIds.includes(w.id);
              const seatsLeft = isReserved ? w.availableSeats - 1 : w.availableSeats;

              return (
                <div
                  key={w.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '28px',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '24px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <span
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--accent-blue)',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-light)'
                        }}
                      >
                        {w.badge}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={14} />
                        {w.date} • {w.time}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-main)' }}>
                      {w.title}
                    </h3>
                    <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                      {w.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <User size={15} />
                        <span>{w.speaker}</span>
                      </div>
                    </div>
                  </div>

                  {/* Seat counter & Action */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: seatsLeft < 10 ? '#dc2626' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={14} />
                      <span>{seatsLeft} seats remaining</span>
                    </div>

                    <button
                      className={`btn ${isReserved ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => handleReserveSeat(w.id, w.title)}
                      disabled={isReserved}
                      style={{ padding: '10px 20px' }}
                    >
                      {isReserved ? (
                        <>
                          <CheckCircle2 size={16} color="#059669" />
                          Seat Reserved
                        </>
                      ) : (
                        'RSVP & Reserve Seat'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkshopsView;
