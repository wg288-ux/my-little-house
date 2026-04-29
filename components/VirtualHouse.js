// components/VirtualHouse.js
import { getTaskStatus } from '../lib/store';

export default function VirtualHouse({ tasks = [], members = [] }) {
  const activeTasks = tasks.filter(t => !t.completed);
  const overdueCount = activeTasks.filter(t => getTaskStatus(t) === 'overdue').length;
  const dueTodayCount = activeTasks.filter(t => getTaskStatus(t) === 'due-today').length;
  const upcomingCount = activeTasks.filter(t => getTaskStatus(t) === 'upcoming').length;

  return (
    <div className="relative select-none" style={{ width: '100%', maxWidth: 400 }}>
      {/* Sky background */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #c8e8f5 0%, #e8f5fd 60%, #7fad8a 60%, #5a8a67 100%)',
          borderRadius: 24,
          aspectRatio: '4/3',
          border: '2px solid rgba(127,173,138,0.3)',
        }}
      >
        {/* Clouds */}
        <div className="absolute" style={{ top: 16, left: 24, opacity: 0.85 }}>
          <CloudShape />
        </div>
        <div className="absolute" style={{ top: 26, right: 32, opacity: 0.7, transform: 'scale(0.7)' }}>
          <CloudShape />
        </div>

        {/* Sun */}
        <div
          className="absolute"
          style={{
            top: 12,
            right: 60,
            width: 40,
            height: 40,
            background: '#f9da74',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(249,218,116,0.6)',
          }}
        />

        {/* House body */}
        <div
          className="absolute"
          style={{
            bottom: '30%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '55%',
          }}
        >
          {/* Roof */}
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: '90px solid transparent',
              borderRight: '90px solid transparent',
              borderBottom: '60px solid #d4856a',
              margin: '0 auto',
              position: 'relative',
              zIndex: 2,
            }}
          />
          {/* Chimney */}
          <div
            style={{
              position: 'absolute',
              top: -22,
              right: '25%',
              width: 22,
              height: 30,
              background: '#c97560',
              borderRadius: '4px 4px 0 0',
              zIndex: 1,
            }}
          />

          {/* Walls */}
          <div
            style={{
              background: '#fdf6ec',
              border: '3px solid rgba(212,133,106,0.3)',
              borderRadius: '0 0 12px 12px',
              padding: '14px 16px 16px',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Windows */}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 10 }}>
              <Window hasAlert={overdueCount > 0} alertType="overdue" />
              <Window hasAlert={dueTodayCount > 0} alertType="due-today" />
            </div>

            {/* Door */}
            <div
              style={{
                width: 32,
                height: 44,
                background: '#7fad8a',
                borderRadius: '16px 16px 0 0',
                margin: '0 auto',
                border: '2px solid rgba(90,138,103,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}
            >
              🚪
            </div>
          </div>

          {/* Alert indicators floating above house */}
          {activeTasks.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: -50,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 6,
                zIndex: 10,
              }}
            >
              {overdueCount > 0 && (
                <AlertBadge count={overdueCount} color="#d4856a" label="overdue" />
              )}
              {dueTodayCount > 0 && (
                <AlertBadge count={dueTodayCount} color="#b8890a" label="today" bgColor="#f9da74" />
              )}
              {upcomingCount > 0 && (
                <AlertBadge count={upcomingCount} color="#5a8a67" label="upcoming" bgColor="#a8c9b0" />
              )}
            </div>
          )}
        </div>

        {/* Ground / grass decoration */}
        <div
          className="absolute"
          style={{ bottom: '22%', left: 20 }}
        >
          <span style={{ fontSize: 22 }}>🌸</span>
        </div>
        <div
          className="absolute"
          style={{ bottom: '22%', right: 24 }}
        >
          <span style={{ fontSize: 24 }}>🌳</span>
        </div>
        <div
          className="absolute"
          style={{ bottom: '22%', left: 60 }}
        >
          <span style={{ fontSize: 18 }}>🌿</span>
        </div>

        {/* Members on lawn */}
        <div
          className="absolute"
          style={{
            bottom: '2%',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 8,
          }}
        >
          {members.slice(0, 4).map((member, i) => (
            <div key={member.id} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: member.avatar?.color || '#a8c9b0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  border: '2px solid white',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                }}
              >
                {member.avatar?.type === 'cat' ? '🐱' :
                 member.avatar?.type === 'dog' ? '🐶' :
                 member.avatar?.type === 'bunny' ? '🐰' :
                 member.avatar?.type === 'bear' ? '🐻' : '🐾'}
              </div>
            </div>
          ))}
        </div>

        {/* Weekly goal all-met celebration */}
        {activeTasks.length === 0 && tasks.length > 0 && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(127,173,138,0.1)', backdropFilter: 'blur(1px)', borderRadius: 24 }}
          >
            <div className="text-center animate-pop-in">
              <div style={{ fontSize: 36 }}>🎉</div>
              <p style={{ fontFamily: 'Fredoka One, cursive', color: '#5a8a67', fontSize: 16 }}>
                All clear!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CloudShape() {
  return (
    <div style={{ position: 'relative', width: 70, height: 28 }}>
      <div style={{
        position: 'absolute', bottom: 0, left: 10, right: 10, height: 18,
        background: 'rgba(255,255,255,0.9)', borderRadius: 20,
      }} />
      <div style={{
        position: 'absolute', bottom: 8, left: 18, width: 26, height: 26,
        background: 'rgba(255,255,255,0.9)', borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute', bottom: 8, left: 34, width: 20, height: 20,
        background: 'rgba(255,255,255,0.9)', borderRadius: '50%',
      }} />
    </div>
  );
}

function Window({ hasAlert, alertType }) {
  const alertColors = {
    overdue: '#d4856a',
    'due-today': '#f9da74',
  };

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          width: 32,
          height: 32,
          background: hasAlert ? 'rgba(249,218,116,0.5)' : '#b8dff0',
          border: `2px solid ${hasAlert ? alertColors[alertType] : 'rgba(127,173,138,0.3)'}`,
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, padding: 4 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ width: 6, height: 6, background: hasAlert ? '#f9da74' : '#7fad8a', borderRadius: 1, opacity: 0.7 }} />
          ))}
        </div>
      </div>
      {hasAlert && (
        <div className="exclamation-alert" style={{ position: 'absolute', top: -8, right: -8, width: 18, height: 18, fontSize: 11 }}>
          !
        </div>
      )}
    </div>
  );
}

function AlertBadge({ count, color, label, bgColor }) {
  return (
    <div
      style={{
        background: bgColor || color,
        color: bgColor ? '#2d3a2e' : 'white',
        borderRadius: 50,
        padding: '3px 8px',
        fontSize: 11,
        fontWeight: 800,
        fontFamily: 'Nunito, sans-serif',
        display: 'flex',
        alignItems: 'center',
        gap: 3,
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        whiteSpace: 'nowrap',
        animation: 'bounce-gentle 1.5s ease-in-out infinite',
      }}
    >
      <span>!</span>
      <span>{count} {label}</span>
    </div>
  );
}
