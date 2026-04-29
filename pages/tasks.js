// pages/tasks.js
import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useApp } from '../lib/AppContext';
import NavBar from '../components/NavBar';
import TaskCard from '../components/TaskCard';
import AddTaskModal from '../components/AddTaskModal';
import ConfettiCelebration from '../components/ConfettiCelebration';
import { getTaskStatus } from '../lib/store';

const FILTERS = ['All', 'My Tasks', 'Open', 'Completed'];

export default function Tasks() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [filter, setFilter] = useState('All');
  const [showAddTask, setShowAddTask] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!state.onboardingComplete) router.push('/onboarding');
  }, [state.onboardingComplete]);

  if (!state.onboardingComplete) return null;

  const handleComplete = (taskId) => {
    dispatch({ type: 'COMPLETE_TASK', payload: { taskId } });
    setShowConfetti(true);
  };

  const filteredTasks = state.tasks.filter(task => {
    if (filter === 'My Tasks') return task.assigneeId === state.currentUser?.id && !task.completed;
    if (filter === 'Open') return task.assigneeId === null && !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  }).sort((a, b) => {
    // Sort: overdue first, then due today, then upcoming, then completed
    const order = { overdue: 0, 'due-today': 1, upcoming: 2, completed: 3 };
    return (order[getTaskStatus(a)] ?? 2) - (order[getTaskStatus(b)] ?? 2);
  });

  const overdueCt = state.tasks.filter(t => !t.completed && getTaskStatus(t) === 'overdue').length;

  return (
    <>
      <Head>
        <title>Tasks · My Little House</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <NavBar />

      <main style={{ paddingBottom: 100, maxWidth: 480, margin: '0 auto' }}>
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: 0 }}>
              Tasks
            </h1>
            <button
              onClick={() => setShowAddTask(true)}
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: 14 }}
            >
              + Add Task
            </button>
          </div>

          {/* Overdue alert */}
          {overdueCt > 0 && (
            <div
              style={{
                background: 'rgba(212,133,106,0.12)',
                border: '1.5px solid rgba(212,133,106,0.4)',
                borderRadius: 14,
                padding: '12px 16px',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div className="exclamation-alert" style={{ flexShrink: 0 }}>!</div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#c0614a' }}>
                {overdueCt} overdue task{overdueCt !== 1 ? 's' : ''} need attention
              </p>
            </div>
          )}

          {/* Filter tabs */}
          <div
            style={{
              display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4,
              scrollbarWidth: 'none', marginBottom: 16,
            }}
          >
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 50,
                  border: `2px solid ${filter === f ? '#7fad8a' : 'rgba(127,173,138,0.25)'}`,
                  background: filter === f ? 'rgba(127,173,138,0.12)' : 'white',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 700,
                  color: filter === f ? '#5a8a67' : '#8a9e8c',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s',
                  flexShrink: 0,
                }}
              >
                {f}
                {f === 'My Tasks' && (
                  <span style={{ marginLeft: 4 }}>
                    ({state.tasks.filter(t => t.assigneeId === state.currentUser?.id && !t.completed).length})
                  </span>
                )}
                {f === 'Open' && (
                  <span style={{ marginLeft: 4 }}>
                    ({state.tasks.filter(t => t.assigneeId === null && !t.completed).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Task list */}
          {filteredTasks.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>
                {filter === 'Completed' ? '📭' : '🌿'}
              </div>
              <p style={{ fontWeight: 700, color: '#5a8a67', margin: 0 }}>
                {filter === 'Completed' ? 'No completed tasks yet' : 'No tasks here'}
              </p>
              <p style={{ fontSize: 13, color: '#8a9e8c', marginTop: 4 }}>
                {filter === 'Completed' ? 'Complete tasks to see them here' : 'Tap + Add Task to create one'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  members={state.members}
                  onComplete={handleComplete}
                  currentUserId={state.currentUser?.id}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {showAddTask && <AddTaskModal onClose={() => setShowAddTask(false)} />}
      <ConfettiCelebration show={showConfetti} onDone={() => setShowConfetti(false)} />
    </>
  );
}
