// components/NavBar.js
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useApp } from '../lib/AppContext';
import Avatar from './Avatar';

const NAV_ITEMS = [
  { href: '/', icon: '🏠', label: 'Home' },
  { href: '/tasks', icon: '✅', label: 'Tasks' },
  { href: '/wishlist', icon: '⭐', label: 'Wishlist' },
  { href: '/leaderboard', icon: '🏆', label: 'Board' },
  { href: '/profile', icon: '👤', label: 'Profile' },
];

export default function NavBar() {
  const router = useRouter();
  const { state } = useApp();
  const { currentUser, tasks } = state;

  const pendingCount = tasks.filter(t => !t.completed && (t.assigneeId === currentUser?.id || t.assigneeId === null)).length;

  return (
    <>
      {/* Top header */}
      <header
        style={{
          background: 'white',
          borderBottom: '2px solid rgba(127,173,138,0.15)',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 24 }}>🏠</span>
          <span style={{ fontFamily: 'Fredoka One, cursive', fontSize: 20, color: '#5a8a67' }}>
            My Little House
          </span>
          {state.household && (
            <span style={{ fontSize: 12, color: '#8a9e8c', fontWeight: 600, marginLeft: 4 }}>
              · {state.household.name}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {pendingCount > 0 && (
            <div
              style={{
                background: '#d4856a',
                color: 'white',
                borderRadius: 50,
                padding: '2px 10px',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {pendingCount} task{pendingCount !== 1 ? 's' : ''}
            </div>
          )}
          <Link href="/profile">
            <Avatar avatar={currentUser?.avatar} size="sm" name={currentUser?.name} />
          </Link>
        </div>
      </header>

      {/* Bottom nav */}
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'white',
          borderTop: '2px solid rgba(127,173,138,0.15)',
          display: 'flex',
          zIndex: 50,
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {NAV_ITEMS.map(item => {
          const isActive = item.href === '/'
            ? router.pathname === '/'
            : router.pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '10px 4px 8px',
                textDecoration: 'none',
                position: 'relative',
              }}
            >
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: isActive ? '#5a8a67' : '#8a9e8c',
                  marginTop: 2,
                }}
              >
                {item.label}
              </span>
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    width: 28,
                    height: 3,
                    background: '#7fad8a',
                    borderRadius: '3px 3px 0 0',
                  }}
                />
              )}
              {item.href === '/tasks' && pendingCount > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: '50%',
                    marginRight: -18,
                    background: '#d4856a',
                    color: 'white',
                    borderRadius: '50%',
                    width: 16,
                    height: 16,
                    fontSize: 10,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {pendingCount}
                </div>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
