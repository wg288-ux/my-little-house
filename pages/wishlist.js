// pages/wishlist.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useApp } from '../lib/AppContext';
import NavBar from '../components/NavBar';
import Avatar from '../components/Avatar';

export default function WishList() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [newItem, setNewItem] = useState('');
  const [convertingId, setConvertingId] = useState(null);
  const [convertDueDate, setConvertDueDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );

  useEffect(() => {
    if (!state.onboardingComplete) router.push('/onboarding');
  }, [state.onboardingComplete]);

  if (!state.onboardingComplete) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    dispatch({ type: 'ADD_WISH_LIST_ITEM', payload: { text: newItem.trim() } });
    setNewItem('');
  };

  const handleVote = (itemId) => {
    dispatch({ type: 'VOTE_WISH_LIST', payload: { itemId } });
  };

  const handleConvert = (itemId) => {
    dispatch({
      type: 'CONVERT_WISH_TO_TASK',
      payload: { itemId, dueDate: new Date(convertDueDate).toISOString() },
    });
    setConvertingId(null);
  };

  const sortedList = [...state.wishList].sort((a, b) => b.votes.length - a.votes.length);

  return (
    <>
      <Head>
        <title>Wish List · My Little House</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <NavBar />

      <main style={{ paddingBottom: 100, maxWidth: 480, margin: '0 auto' }}>
        <div style={{ padding: '20px 16px 0' }}>
          <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', marginBottom: 4 }}>
            Wish List
          </h1>
          <p style={{ fontSize: 14, color: '#8a9e8c', marginBottom: 20 }}>
            Suggest household ideas. Upvote to prioritize. Convert to tasks when ready.
          </p>

          {/* Add item form */}
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            <input
              type="text"
              value={newItem}
              onChange={e => setNewItem(e.target.value)}
              placeholder="Suggest something for the house..."
              style={{
                flex: 1,
                padding: '12px 16px',
                borderRadius: 12,
                border: '2px solid rgba(127,173,138,0.3)',
                fontSize: 14,
                outline: 'none',
                background: '#fafaf9',
              }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '12px 18px', fontSize: 14, whiteSpace: 'nowrap' }}>
              Add
            </button>
          </form>

          {sortedList.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>✨</div>
              <p style={{ fontWeight: 700, color: '#5a8a67', margin: 0 }}>No ideas yet</p>
              <p style={{ fontSize: 13, color: '#8a9e8c', marginTop: 4 }}>
                Suggest something for your household!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sortedList.map((item, idx) => {
                const hasVoted = item.votes.includes(state.currentUser?.id);
                const adder = state.members.find(m => m.id === item.addedBy);

                return (
                  <div key={item.id} className="card" style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      {/* Vote button */}
                      <button
                        onClick={() => handleVote(item.id)}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '6px 10px',
                          borderRadius: 12,
                          border: `2px solid ${hasVoted ? '#7fad8a' : 'rgba(127,173,138,0.25)'}`,
                          background: hasVoted ? 'rgba(127,173,138,0.12)' : 'white',
                          cursor: 'pointer',
                          minWidth: 44,
                          transition: 'all 0.15s',
                          flexShrink: 0,
                        }}
                      >
                        <span style={{ fontSize: 14 }}>{hasVoted ? '👍' : '👍'}</span>
                        <span style={{
                          fontSize: 13, fontWeight: 800,
                          color: hasVoted ? '#5a8a67' : '#8a9e8c',
                          lineHeight: 1.2,
                        }}>
                          {item.votes.length}
                        </span>
                      </button>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                          {idx === 0 && item.votes.length > 0 && (
                            <span style={{ fontSize: 11, background: '#f9da74', borderRadius: 50, padding: '2px 8px', fontWeight: 800, color: '#2d3a2e' }}>
                              🔥 Top pick
                            </span>
                          )}
                        </div>
                        <p style={{ fontWeight: 700, fontSize: 15, color: '#2d3a2e', margin: '0 0 6px' }}>
                          {item.text}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {adder && (
                            <>
                              <Avatar avatar={adder.avatar} size="xs" name={adder.name} />
                              <span style={{ fontSize: 12, color: '#8a9e8c' }}>
                                Added by {adder.name}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Convert to task */}
                        {convertingId === item.id ? (
                          <div style={{ marginTop: 10, padding: 12, background: 'rgba(127,173,138,0.08)', borderRadius: 10 }}>
                            <p style={{ fontSize: 12, fontWeight: 700, color: '#5a8a67', margin: '0 0 8px' }}>
                              Set a due date:
                            </p>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <input
                                type="date"
                                value={convertDueDate}
                                onChange={e => setConvertDueDate(e.target.value)}
                                style={{
                                  flex: 1, padding: '8px 12px', borderRadius: 8,
                                  border: '2px solid rgba(127,173,138,0.3)', fontSize: 13, outline: 'none',
                                }}
                              />
                              <button onClick={() => handleConvert(item.id)} className="btn-primary" style={{ padding: '8px 14px', fontSize: 13 }}>
                                Convert
                              </button>
                              <button onClick={() => setConvertingId(null)} className="btn-secondary" style={{ padding: '8px 12px', fontSize: 13 }}>
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          item.votes.length > 0 && (
                            <button
                              onClick={() => setConvertingId(item.id)}
                              style={{
                                marginTop: 8,
                                background: 'none', border: 'none', cursor: 'pointer',
                                fontSize: 12, fontWeight: 700, color: '#7fad8a',
                                padding: 0,
                              }}
                            >
                              → Convert to task
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
