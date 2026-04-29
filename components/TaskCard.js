// components/TaskCard.js
import { useState } from 'react';
import { getTaskStatus } from '../lib/store';
import Avatar from './Avatar';

const STATUS_CONFIG = {
  overdue: { label: 'Overdue', className: 'tag-overdue', dot: '#d4856a' },
  'due-today': { label: 'Due Today', className: 'tag-due-today', dot: '#b8890a' },
  upcoming: { label: 'Upcoming', className: 'tag-upcoming', dot: '#7fad8a' },
  completed: { label: 'Done', className: '', dot: '#7fad8a' },
};

export default function TaskCard({ task, members = [], onComplete, currentUserId, isCompact = false }) {
  const [completing, setCompleting] = useState(false);
  const status = getTaskStatus(task);
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.upcoming;

  const assignee = members.find(m => m.id === task.assigneeId);
  const creator = members.find(m => m.id === task.createdBy);
  const completor = members.find(m => m.id === task.completedBy);

  const isMyTask = task.assigneeId === currentUserId || task.assigneeId === null;
  const canComplete = !task.completed && isMyTask;

  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const dueDateStr = dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';

  const handleComplete = async () => {
    if (!canComplete) return;
    setCompleting(true);
    await new Promise(r => setTimeout(r, 300));
    onComplete(task.id);
    setCompleting(false);
  };

  return (
    <div
      className={`card transition-all duration-200 ${task.completed ? 'opacity-60' : ''}`}
      style={{ padding: isCompact ? '12px 16px' : '16px 20px' }}
    >
      <div className="flex items-start gap-3">
        {/* Complete button */}
        {!task.completed && (
          <button
            onClick={handleComplete}
            disabled={!canComplete}
            title={canComplete ? 'Mark complete' : 'Not assigned to you'}
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              border: `2px solid ${canComplete ? '#7fad8a' : '#ccc'}`,
              background: 'white',
              cursor: canComplete ? 'pointer' : 'not-allowed',
              flexShrink: 0,
              marginTop: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              transform: completing ? 'scale(1.2)' : 'scale(1)',
            }}
          >
            {completing && <span style={{ fontSize: 12 }}>✓</span>}
          </button>
        )}
        {task.completed && (
          <div
            style={{
              width: 26, height: 26, borderRadius: '50%',
              background: '#7fad8a', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, flexShrink: 0, marginTop: 2,
            }}
          >
            ✓
          </div>
        )}

        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              style={{
                fontWeight: 700,
                fontSize: 15,
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#8a9e8c' : '#2d3a2e',
              }}
            >
              {task.name}
            </span>
            <span className={`tag ${cfg.className}`} style={{ flexShrink: 0 }}>
              {cfg.label}
            </span>
          </div>

          {task.description && !isCompact && (
            <p style={{ fontSize: 13, color: '#8a9e8c', marginTop: 3, marginBottom: 4 }}>
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-3 flex-wrap" style={{ marginTop: 6 }}>
            {/* Due date */}
            {dueDateStr && (
              <span style={{ fontSize: 12, color: '#8a9e8c' }}>
                📅 {dueDateStr}
              </span>
            )}

            {/* Assignee */}
            {assignee ? (
              <div className="flex items-center gap-1">
                <Avatar avatar={assignee.avatar} size="xs" name={assignee.name} />
                <span style={{ fontSize: 12, color: '#8a9e8c' }}>{assignee.name}</span>
              </div>
            ) : (
              <span style={{ fontSize: 12, color: '#b8890a', fontWeight: 600 }}>
                🙋 Open to anyone
              </span>
            )}

            {/* Credits */}
            <span className="credit-badge" style={{ marginLeft: 'auto' }}>
              ⭐ {task.credits || 10}
            </span>
          </div>

          {task.completed && completor && (
            <p style={{ fontSize: 12, color: '#7fad8a', marginTop: 4, fontWeight: 600 }}>
              ✅ Completed by {completor.name}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
