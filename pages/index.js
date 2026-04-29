// pages/index.js
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useApp } from '../lib/AppContext';
import NavBar from '../components/NavBar';
import VirtualHouse from '../components/VirtualHouse';
import WeeklyProgress from '../components/WeeklyProgress';
import TaskCard from '../components/TaskCard';
import AddTaskModal from '../components/AddTaskModal';
import ConfettiCelebration from '../components/ConfettiCelebration';
import Avatar from '../components/Avatar';
import { getTaskStatus, getMemberWeeklyCredits } from '../lib/store';

export default function Home() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [showAddTask, setShowAddTask] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastCompleted, setLastCompleted] = useState(null);

  useEffect(() => {
    if (!state.onboardingComplete) {
      router.push('/onboarding');
    }
  }, [state.onboardingComplete]);

  if (!state.onboardingComplete) return null;

  const myTasks = state.tasks.filter(t =>
    !t.completed && (t.assigneeId === state.currentUser?.id || t.assigneeId === null)
  );
  const activeTasks = state.tasks.filter(t => !t.completed);

  const handleComplete = (taskId) => {
    dispatch({ type: 'COMPLETE_TASK', payload: { taskId } });
    setShowConfetti(true);
    setLastCompleted(taskId);
  };

  return (
    <>
      <Head>
        <title>Home · My Little House</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <NavBar />

      <main style={{ paddingBottom: 90, paddingTop: 0, maxWidth: 480, margin: '0 auto' }}>
        {/* Virtual House */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <VirtualHouse tasks={state.tasks} members={state.members} />
          </div>
        </div>

        {/* Welcome + household info */}
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 22, color: '#2d3a2e', margin: 0 }}>
              {state.household?.name || 'My Little House'}
            </h1>
            <div style={{ fontSize: 12, color: '#8a9e8c', fontWeight: 600 }}>
              {state.members.length} roommate{state.members.length !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Member avatars */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
            {state.members.map(member => (
              <div key={member.id} style={{ textAlign: 'center' }}>
                <Avatar avatar={member.avatar} size="sm" name={member.name} />
                <p style={{ fontSize: 10, color: '#8a9e8c', margin: '4px 0 0', fontWeight: 600 }}>
                  {member.name.split(' ')[0]}
                </p>
              </div>
            ))}
          </div>

          {/* Weekly Progress */}
          <WeeklyProgress tasks={state.tasks} />
        </div>

        {/* My Tasks Section */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#2d3a2e', margin: 0 }}>
              My Tasks
              {myTasks.length > 0 && (
                <span style={{
                  marginLeft: 8, background: '#d4856a', color: 'white',
                  borderRadius: 50, padding: '2px 8px', fontSize: 12,
                }}>
                  {myTasks.length}
                </span>
              )}
            </h2>
          </div>

          {myTasks.length === 0 ? (
            <div
              className="card"
              style={{ padding: 24, textAlign: 'center' }}
            >
              <div style={{ fontSize: 36, marginBottom: 8 }}>🎉</div>
              <p style={{ fontWeight: 700, color: '#5a8a67', margin: 0 }}>You're all caught up!</p>
              <p style={{ fontSize: 13, color: '#8a9e8c', marginTop: 4 }}>No pending tasks right now.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {myTasks.map(task => (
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

        {/* All household activity */}
        {activeTasks.filter(t => t.assigneeId !== state.currentUser?.id && t.assigneeId !== null).length > 0 && (
          <div style={{ padding: '20px 16px 0' }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#2d3a2e', marginBottom: 12 }}>
              Household Activity
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeTasks
                .filter(t => t.assigneeId !== state.currentUser?.id && t.assigneeId !== null)
                .map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    members={state.members}
                    onComplete={handleComplete}
                    currentUserId={state.currentUser?.id}
                    isCompact
                  />
                ))
              }
            </div>
          </div>
        )}

        {/* Member credits this week */}
        <div style={{ padding: '20px 16px 0' }}>
          <h2 style={{ fontSize: 16, fontWeight: 800, color: '#2d3a2e', marginBottom: 12 }}>
            This Week's Contributions
          </h2>
          <div className="card" style={{ padding: '12px 16px' }}>
            {state.members.map(member => {
              const credits = getMemberWeeklyCredits(state.tasks, member.id);
              const maxCredits = Math.max(...state.members.map(m => getMemberWeeklyCredits(state.tasks, m.id)), 1);
              return (
                <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(127,173,138,0.1)' }}>
                  <Avatar avatar={member.avatar} size="xs" name={member.name} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, fontSize: 13, color: '#2d3a2e' }}>
                        {member.name}{member.id === state.currentUser?.id ? ' (you)' : ''}
                      </span>
                      <span className="credit-badge" style={{ fontSize: 11 }}>⭐ {credits}</span>
                    </div>
                    <div className="progress-bar-track" style={{ height: 8 }}>
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${(credits / maxCredits) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* FAB */}
      <button
        onClick={() => setShowAddTask(true)}
        style={{
          position: 'fixed',
          bottom: 80,
          right: 20,
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: '#7fad8a',
          color: 'white',
          fontSize: 28,
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(127,173,138,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 40,
          transition: 'all 0.2s',
        }}
        className="animate-pulse-glow"
        title="Add Task"
      >
        +
      </button>

      {showAddTask && <AddTaskModal onClose={() => setShowAddTask(false)} />}
      <ConfettiCelebration show={showConfetti} onDone={() => setShowConfetti(false)} />
    </>
  );
}
