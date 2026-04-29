// components/AddTaskModal.js
import { useState } from 'react';
import { useApp } from '../lib/AppContext';
import { CREDIT_VALUES, getAISuggestedTask } from '../lib/store';

export default function AddTaskModal({ onClose }) {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState({
    name: '',
    description: '',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    assigneeId: state.currentUser?.id,
    difficulty: 'medium',
  });
  const [showAISuggestion, setShowAISuggestion] = useState(true);
  const aiSuggestion = getAISuggestedTask();

  const credits = CREDIT_VALUES[form.difficulty];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    dispatch({
      type: 'ADD_TASK',
      payload: {
        name: form.name.trim(),
        description: form.description.trim(),
        dueDate: new Date(form.dueDate).toISOString(),
        assigneeId: form.assigneeId || null,
        credits: CREDIT_VALUES[form.difficulty],
      },
    });
    onClose();
  };

  const applyAISuggestion = () => {
    setForm(prev => ({
      ...prev,
      name: aiSuggestion.name,
      description: aiSuggestion.description,
      difficulty: aiSuggestion.difficulty,
    }));
    setShowAISuggestion(false);
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(45,58,46,0.4)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        backdropFilter: 'blur(2px)',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="animate-pop-in"
        style={{
          background: 'white',
          borderRadius: '24px 24px 0 0',
          padding: '24px 24px 40px',
          width: '100%',
          maxWidth: 480,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Drag handle */}
        <div style={{ width: 40, height: 4, background: '#e0e0e0', borderRadius: 4, margin: '0 auto 20px' }} />

        <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 22, color: '#2d3a2e', margin: 0 }}>
            Create Task
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#8a9e8c' }}>
            ×
          </button>
        </div>

        {/* AI Suggestion */}
        {showAISuggestion && (
          <div
            style={{
              background: 'rgba(127,173,138,0.1)',
              border: '1.5px solid rgba(127,173,138,0.3)',
              borderRadius: 16,
              padding: '12px 16px',
              marginBottom: 20,
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 800, color: '#5a8a67', margin: '0 0 4px' }}>
              ✨ AI Suggestion
            </p>
            <p style={{ fontSize: 14, color: '#2d3a2e', margin: '0 0 8px', fontWeight: 600 }}>
              {aiSuggestion.name}
            </p>
            <p style={{ fontSize: 12, color: '#8a9e8c', margin: '0 0 10px' }}>
              {aiSuggestion.description}
            </p>
            <div className="flex gap-2">
              <button onClick={applyAISuggestion} className="btn-primary" style={{ padding: '6px 16px', fontSize: 13 }}>
                Use this
              </button>
              <button onClick={() => setShowAISuggestion(false)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: 13 }}>
                Dismiss
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Task name */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: '#5a8a67', display: 'block', marginBottom: 6 }}>
              Task Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Take out the trash"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid rgba(127,173,138,0.3)',
                fontSize: 15,
                outline: 'none',
                background: '#fafaf9',
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: '#5a8a67', display: 'block', marginBottom: 6 }}>
              Notes (optional)
            </label>
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Any extra details..."
              rows={2}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid rgba(127,173,138,0.3)',
                fontSize: 14,
                outline: 'none',
                background: '#fafaf9',
                resize: 'none',
              }}
            />
          </div>

          {/* Due date */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: '#5a8a67', display: 'block', marginBottom: 6 }}>
              Due Date
            </label>
            <input
              type="date"
              value={form.dueDate}
              onChange={e => setForm({ ...form, dueDate: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid rgba(127,173,138,0.3)',
                fontSize: 15,
                outline: 'none',
                background: '#fafaf9',
              }}
            />
          </div>

          {/* Assignee */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: '#5a8a67', display: 'block', marginBottom: 6 }}>
              Assign To
            </label>
            <select
              value={form.assigneeId || ''}
              onChange={e => setForm({ ...form, assigneeId: e.target.value || null })}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid rgba(127,173,138,0.3)',
                fontSize: 14,
                outline: 'none',
                background: '#fafaf9',
                cursor: 'pointer',
              }}
            >
              <option value="">Anyone can claim</option>
              {state.members.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name}{m.id === state.currentUser?.id ? ' (you)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty / credits */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: '#5a8a67', display: 'block', marginBottom: 8 }}>
              Difficulty · <span style={{ color: '#b8890a' }}>⭐ {credits} credits</span>
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {Object.entries(CREDIT_VALUES).map(([diff, val]) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setForm({ ...form, difficulty: diff })}
                  style={{
                    flex: 1,
                    padding: '10px 4px',
                    borderRadius: 12,
                    border: `2px solid ${form.difficulty === diff ? '#7fad8a' : 'rgba(127,173,138,0.25)'}`,
                    background: form.difficulty === diff ? 'rgba(127,173,138,0.12)' : 'white',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 700,
                    color: form.difficulty === diff ? '#5a8a67' : '#8a9e8c',
                    transition: 'all 0.15s',
                  }}
                >
                  {diff === 'easy' ? '😌' : diff === 'medium' ? '💪' : '🔥'}<br />
                  {diff}<br />
                  <span style={{ fontWeight: 600, fontSize: 12 }}>⭐ {val}</span>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: 16, padding: '14px' }}>
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}
