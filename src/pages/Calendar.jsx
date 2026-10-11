import React, { useState, useEffect } from 'react';
import { showToast } from '../v4/toast.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const COLOR_OPTIONS = [
  { value: '', label: 'Teal', var: 'var(--primary)' },
  { value: 'blue', label: 'Blue', var: 'var(--blue)' },
  { value: 'yellow', label: 'Yellow', var: 'var(--yellow)' },
  { value: 'red', label: 'Red', var: 'var(--red)' },
  { value: 'purple', label: 'Purple', var: 'var(--purple)' }
];

export default function Calendar() {
  // 1. Detect actual current date (today)
  const [currentDate, setCurrentDate] = useState(() => new Date());
  // Tracks selected day for Day View and Modal additions
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  // 2. View modes: 'month' | 'week' | 'day'
  const [viewMode, setViewMode] = useState('month');

  // 3. Clean/empty events list (no hardcoded mock notes)
  const [events, setEvents] = useState({});

  // Modal control states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('create'); // 'create' | 'edit'
  const [modalTitle, setModalTitle] = useState('');
  const [modalDate, setModalDate] = useState('');
  const [modalColor, setModalColor] = useState('');
  const [editingEventId, setEditingEventId] = useState(null);

  // Helper date utilities
  const getISOKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const getISOKeyFromYMD = (y, m, d) => {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };

  // Navigations
  const handlePrev = () => {
    if (viewMode === 'month') {
      setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    } else if (viewMode === 'week') {
      setCurrentDate(prev => new Date(prev.setDate(prev.getDate() - 7)));
    } else if (viewMode === 'day') {
      setCurrentDate(prev => new Date(prev.setDate(prev.getDate() - 1)));
    }
  };

  const handleNext = () => {
    if (viewMode === 'month') {
      setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    } else if (viewMode === 'week') {
      setCurrentDate(prev => new Date(prev.setDate(prev.getDate() + 7)));
    } else if (viewMode === 'day') {
      setCurrentDate(prev => new Date(prev.setDate(prev.getDate() + 1)));
    }
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
    setViewMode('month');
    showToast('Jumped to today', { variant: 'info' });
  };

  // Calendar calculations (Gregorian Mon-Sun grid)
  const renderMonthDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const today = new Date();
    const todayKey = getISOKey(today);

    const firstDay = new Date(year, month, 1);
    // Convert Sun-Sat index to Mon-Sun index (0 = Monday, 6 = Sunday)
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();

    const daysGrid = [];

    // 1. Previous month padding days
    for (let i = startOffset; i > 0; i--) {
      daysGrid.push({
        dayNum: daysInPrev - i + 1,
        isMuted: true,
        dateKey: getISOKeyFromYMD(year, month - 1, daysInPrev - i + 1),
        fullDate: new Date(year, month - 1, daysInPrev - i + 1)
      });
    }

    // 2. Active month days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = getISOKeyFromYMD(year, month, d);
      daysGrid.push({
        dayNum: d,
        isMuted: false,
        isToday: dateKey === todayKey,
        dateKey,
        fullDate: new Date(year, month, d)
      });
    }

    // 3. Next month padding days to complete 6-row grid (42 cells)
    const trailingCount = 42 - daysGrid.length;
    for (let d = 1; d <= trailingCount; d++) {
      daysGrid.push({
        dayNum: d,
        isMuted: true,
        dateKey: getISOKeyFromYMD(year, month + 1, d),
        fullDate: new Date(year, month + 1, d)
      });
    }

    return daysGrid;
  };

  const renderWeekDays = () => {
    // Find Monday of the current week
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const day = currentDate.getDate();

    const currentDayOfWeek = currentDate.getDay(); // 0 is Sun, 1 is Mon
    const distanceToMonday = (currentDayOfWeek + 6) % 7;
    const monday = new Date(year, month, day - distanceToMonday);

    const daysGrid = [];
    for (let i = 0; i < 7; i++) {
      const targetDate = new Date(monday);
      targetDate.setDate(monday.getDate() + i);
      const dateKey = getISOKey(targetDate);
      
      daysGrid.push({
        dayNum: targetDate.getDate(),
        fullDate: targetDate,
        dateKey,
        isToday: dateKey === getISOKey(new Date()),
        monthName: MONTHS[targetDate.getMonth()].substring(0, 3)
      });
    }
    return daysGrid;
  };

  // Event modal Handlers
  const openCreateModal = (optDate = null) => {
    const defaultDate = optDate ? getISOKey(optDate) : getISOKey(currentDate);
    setModalType('create');
    setModalTitle('');
    setModalDate(defaultDate);
    setModalColor('');
    setIsModalOpen(true);
  };

  const openEditModal = (e, dateKey, eventIdx) => {
    e.stopPropagation();
    const ev = events[dateKey][eventIdx];
    setModalType('edit');
    setModalTitle(ev.title);
    setModalDate(dateKey);
    setModalColor(ev.color);
    setEditingEventId({ dateKey, idx: eventIdx });
    setIsModalOpen(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!modalTitle.trim() || !modalDate) {
      showToast('Title and Date are required', { variant: 'warning' });
      return;
    }

    const newEvent = {
      title: modalTitle.trim(),
      color: modalColor
    };

    if (modalType === 'create') {
      // Add event to key
      setEvents(prev => {
        const list = prev[modalDate] ? [...prev[modalDate]] : [];
        return {
          ...prev,
          [modalDate]: [...list, newEvent]
        };
      });
      showToast('Event created successfully', { variant: 'success' });
    } else {
      // Edit existing event
      const { dateKey, idx } = editingEventId;
      setEvents(prev => {
        const copy = { ...prev };
        
        // Remove from old date
        const oldList = [...copy[dateKey]];
        oldList.splice(idx, 1);
        if (oldList.length === 0) delete copy[dateKey];
        else copy[dateKey] = oldList;

        // Add to new date
        const newList = copy[modalDate] ? [...copy[modalDate]] : [];
        copy[modalDate] = [...newList, newEvent];

        return copy;
      });
      showToast('Event updated successfully', { variant: 'success' });
    }

    setIsModalOpen(false);
  };

  const handleDeleteEvent = () => {
    if (!editingEventId) return;
    const { dateKey, idx } = editingEventId;
    
    setEvents(prev => {
      const copy = { ...prev };
      const list = [...copy[dateKey]];
      list.splice(idx, 1);
      if (list.length === 0) delete copy[dateKey];
      else copy[dateKey] = list;
      return copy;
    });

    showToast('Event deleted', { variant: 'info' });
    setIsModalOpen(false);
  };

  // Click day handler
  const handleDayClick = (date) => {
    setSelectedDate(date);
    setCurrentDate(date);
    setViewMode('day');
  };

  // Dynamic Toolbar Header Text
  const getHeaderTitle = () => {
    if (viewMode === 'month') {
      return `${MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    } else if (viewMode === 'week') {
      const startDays = renderWeekDays();
      const first = startDays[0].fullDate;
      const last = startDays[6].fullDate;
      if (first.getFullYear() !== last.getFullYear()) {
        return `${MONTHS[first.getMonth()]} ${first.getFullYear()} – ${MONTHS[last.getMonth()]} ${last.getFullYear()}`;
      }
      if (first.getMonth() !== last.getMonth()) {
        return `${MONTHS[first.getMonth()]} – ${MONTHS[last.getMonth()]} ${first.getFullYear()}`;
      }
      return `${MONTHS[first.getMonth()]} ${first.getFullYear()}`;
    } else {
      return `${MONTHS[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-pretitle">Schedule</div>
            <h1 className="page-title">Calendar</h1>
          </div>
          <div className="page-actions">
            <button className="btn btn-outline" onClick={handleToday}>Today</button>
            <button className="btn btn-primary" onClick={() => openCreateModal()}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: '14px', height: '14px', marginRight: '5px' }}>
                <path d="M4 8h8M8 4v8"/>
              </svg>
              New event
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Card */}
      <div className="card">
        <div className="calendar-toolbar" style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border-color-light)' }}>
          <div className="nav-btns" style={{ display: 'flex', gap: '5px' }}>
            <button className="card-opt-btn" aria-label="Previous month" onClick={handlePrev}>
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 3L5 7l4 4"/></svg>
            </button>
            <button className="card-opt-btn" aria-label="Next month" onClick={handleNext}>
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 3l4 4-4 4"/></svg>
            </button>
          </div>
          
          <div className="calendar-month" style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginLeft: '12px' }}>
            {getHeaderTitle()}
          </div>
          
          <div className="spacer" style={{ flexGrow: 1 }}></div>
          
          {/* Functional tabs (Month, Week, Day) */}
          <div className="chart-tabs">
            <button 
              className={`chart-tab ${viewMode === 'month' ? 'active' : ''}`}
              onClick={() => setViewMode('month')}
            >
              Month
            </button>
            <button 
              className={`chart-tab ${viewMode === 'week' ? 'active' : ''}`}
              onClick={() => setViewMode('week')}
            >
              Week
            </button>
            <button 
              className={`chart-tab ${viewMode === 'day' ? 'active' : ''}`}
              onClick={() => setViewMode('day')}
            >
              Day
            </button>
          </div>
        </div>

        {/* View Grid: MONTH VIEW */}
        {viewMode === 'month' && (
          <div className="calendar-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div className="dow" key={day}>{day}</div>
            ))}
            
            {renderMonthDays().map((cell, idx) => {
              const dayEvents = events[cell.dateKey] || [];
              return (
                <div 
                  className={`calendar-day ${cell.isMuted ? 'muted' : ''} ${cell.isToday ? 'today' : ''}`}
                  key={idx}
                  onClick={() => !cell.isMuted && handleDayClick(cell.fullDate)}
                  style={{ cursor: cell.isMuted ? 'default' : 'pointer' }}
                >
                  <span className="day-num">{cell.dayNum}</span>
                  {dayEvents.map((ev, evIdx) => (
                    <span 
                      className={`calendar-event ${ev.color}`} 
                      key={evIdx}
                      onClick={(e) => openEditModal(e, cell.dateKey, evIdx)}
                    >
                      {ev.title}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* View Grid: WEEK VIEW */}
        {viewMode === 'week' && (
          <div className="calendar-grid" style={{ gridTemplateRows: 'auto 1fr' }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div className="dow" key={day}>{day}</div>
            ))}
            
            {renderWeekDays().map((cell, idx) => {
              const dayEvents = events[cell.dateKey] || [];
              return (
                <div 
                  className={`calendar-day ${cell.isToday ? 'today' : ''}`}
                  key={idx}
                  onClick={() => handleDayClick(cell.fullDate)}
                  style={{ minHeight: '300px', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span className="day-num" style={{ fontWeight: 600 }}>{cell.dayNum}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-disabled)' }}>{cell.monthName}</span>
                  </div>
                  {dayEvents.map((ev, evIdx) => (
                    <span 
                      className={`calendar-event ${ev.color}`} 
                      key={evIdx}
                      onClick={(e) => openEditModal(e, cell.dateKey, evIdx)}
                    >
                      {ev.title}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* View Grid: DAY VIEW */}
        {viewMode === 'day' && (
          <div style={{ padding: '24px' }}>
            <div className="card" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
              <div className="card-header" style={{ borderBottom: '1px solid var(--border-color-light)', padding: '14px 18px' }}>
                <h3 className="card-title" style={{ fontSize: '14px', fontWeight: 600 }}>
                  Events for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </h3>
              </div>
              <div className="card-body" style={{ padding: '20px' }}>
                {(() => {
                  const dayKey = getISOKey(selectedDate);
                  const dayEvents = events[dayKey] || [];
                  
                  if (dayEvents.length === 0) {
                    return (
                      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ marginBottom: '10px' }}>
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                          <line x1="16" y1="2" x2="16" y2="6"/>
                          <line x1="8" y1="2" x2="8" y2="6"/>
                          <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        <p style={{ margin: 0, fontSize: '13px' }}>No events scheduled for this day.</p>
                        <button 
                          className="btn btn-outline btn-sm" 
                          style={{ marginTop: '14px' }}
                          onClick={() => openCreateModal(selectedDate)}
                        >
                          + Add Event
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {dayEvents.map((ev, evIdx) => (
                        <div 
                          key={evIdx}
                          style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            padding: '12px 16px',
                            borderLeft: `4px solid ${COLOR_OPTIONS.find(c => c.value === ev.color)?.var || 'var(--primary)'}`,
                            background: 'var(--bg-surface-secondary)',
                            borderRadius: '4px'
                          }}
                        >
                          <span style={{ fontWeight: 500, fontSize: '13.5px' }}>{ev.title}</span>
                          <button 
                            className="btn btn-outline btn-sm"
                            onClick={(e) => openEditModal(e, dayKey, evIdx)}
                          >
                            Edit
                          </button>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* REACT STATE EVENT CREATION/EDITION MODAL */}
      {isModalOpen && (
        <div className="modal-backdrop show" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1050 }}>
          <div className="modal" style={{ display: 'block', position: 'static', maxWidth: '460px', width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <div className="modal-header" style={{ padding: '14px 18px', borderBottom: '1px solid var(--border-color-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h5 className="modal-title" style={{ fontSize: '14px', fontWeight: 600, margin: 0 }}>
                {modalType === 'create' ? 'Create Event' : 'Edit Event'}
              </h5>
              <button type="button" className="close-btn" style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            
            <form onSubmit={handleSaveEvent}>
              <div className="modal-body" style={{ padding: '20px' }}>
                <div className="form-group" style={{ marginBottom: '14px' }}>
                  <label className="form-label" htmlFor="ev-title" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.5px' }}>Title</label>
                  <input 
                    type="text" 
                    id="ev-title" 
                    className="form-control" 
                    placeholder="Event Title"
                    value={modalTitle}
                    onChange={(e) => setModalTitle(e.target.value)}
                    required 
                    autoFocus
                  />
                </div>
                
                <div className="form-group" style={{ marginBottom: '14px' }}>
                  <label className="form-label" htmlFor="ev-date" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.5px' }}>Date</label>
                  <input 
                    type="date" 
                    id="ev-date" 
                    className="form-control" 
                    value={modalDate}
                    onChange={(e) => setModalDate(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '5px' }}>
                  <label className="form-label" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '.5px' }}>Color</label>
                  <div className="color-swatches" role="radiogroup" aria-label="Event color" style={{ display: 'flex', gap: '8px', marginTop: '5px' }}>
                    {COLOR_OPTIONS.map((c) => (
                      <React.Fragment key={c.value}>
                        <input 
                          type="radio" 
                          id={`color-${c.value || 'default'}`}
                          name="event-color" 
                          value={c.value}
                          checked={modalColor === c.value}
                          onChange={() => setModalColor(c.value)}
                          style={{ display: 'none' }}
                        />
                        <label 
                          htmlFor={`color-${c.value || 'default'}`}
                          style={{ 
                            width: '24px', 
                            height: '24px', 
                            borderRadius: '50%', 
                            background: c.var, 
                            cursor: 'pointer',
                            border: modalColor === c.value ? '2px solid var(--text)' : '2px solid transparent',
                            boxShadow: modalColor === c.value ? '0 0 4px rgba(0,0,0,0.2)' : 'none',
                            transition: 'all 120ms'
                          }}
                          title={c.label}
                        />
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="modal-footer" style={{ padding: '14px 18px', borderTop: '1px solid var(--border-color-light)', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                {modalType === 'edit' && (
                  <button type="button" className="btn btn-outline" style={{ borderColor: 'var(--red)', color: 'var(--red)' }} onClick={handleDeleteEvent}>
                    Delete
                  </button>
                )}
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
