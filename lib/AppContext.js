// lib/AppContext.js
import { createContext, useContext, useReducer, useEffect } from 'react';
import {
  getInitialState,
  generateInviteCode,
  generateId,
  getMemberTotalCredits,
  WEEKLY_GOAL,
} from './store';

const AppContext = createContext(null);

function appReducer(state, action) {
  switch (action.type) {
    case 'COMPLETE_ONBOARDING_STEP1': {
      const userId = generateId();
      const member = {
        id: userId,
        name: action.payload.name,
        email: action.payload.email,
        avatar: null,
        isCurrentUser: true,
        joinedAt: new Date().toISOString(),
      };
      return {
        ...state,
        currentUser: member,
        currentStep: 2,
      };
    }

    case 'SETUP_HOUSEHOLD': {
      const inviteCode = generateInviteCode();
      const household = {
        id: generateId(),
        name: action.payload.name,
        inviteCode,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        household,
        inviteCode,
        members: [state.currentUser],
        currentStep: 3,
      };
    }

    case 'JOIN_HOUSEHOLD': {
      // In prototype, simulate joining with code
      const inviteCode = generateInviteCode();
      const household = {
        id: generateId(),
        name: "Maple Street House",
        inviteCode,
        createdAt: new Date().toISOString(),
      };
      // Add some mock members
      const mockMembers = [
        {
          id: generateId(),
          name: 'Alex',
          email: 'alex@example.com',
          avatar: { type: 'dog', color: '#b8dff0', outfit: 'chef' },
          isCurrentUser: false,
          joinedAt: new Date().toISOString(),
        },
        {
          id: generateId(),
          name: 'Jordan',
          email: 'jordan@example.com',
          avatar: { type: 'bunny', color: '#c9b8f0', outfit: 'casual' },
          isCurrentUser: false,
          joinedAt: new Date().toISOString(),
        },
      ];
      return {
        ...state,
        household,
        inviteCode,
        members: [state.currentUser, ...mockMembers],
        currentStep: 3,
      };
    }

    case 'SET_AVATAR': {
      const updatedUser = { ...state.currentUser, avatar: action.payload };
      const updatedMembers = state.members.map(m =>
        m.id === updatedUser.id ? updatedUser : m
      );
      return {
        ...state,
        currentUser: updatedUser,
        members: updatedMembers,
        currentStep: 4,
      };
    }

    case 'COMPLETE_ONBOARDING': {
      // Add demo tasks and data
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      const nextWeek = new Date(now);
      nextWeek.setDate(now.getDate() + 5);

      const demoTasks = state.members.length > 1 ? [
        {
          id: generateId(),
          name: 'Take out recycling',
          description: 'Blue bin to the curb by 7am',
          dueDate: yesterday.toISOString(),
          assigneeId: state.members[1]?.id,
          createdBy: state.currentUser.id,
          completed: false,
          credits: 5,
          createdAt: new Date().toISOString(),
        },
        {
          id: generateId(),
          name: 'Vacuum living room',
          description: '',
          dueDate: now.toISOString(),
          assigneeId: state.currentUser.id,
          createdBy: state.members[1]?.id || state.currentUser.id,
          completed: false,
          credits: 10,
          createdAt: new Date().toISOString(),
        },
        {
          id: generateId(),
          name: 'Wipe down kitchen counters',
          description: 'Use the spray under the sink',
          dueDate: tomorrow.toISOString(),
          assigneeId: null,
          createdBy: state.currentUser.id,
          completed: false,
          credits: 5,
          createdAt: new Date().toISOString(),
        },
        {
          id: generateId(),
          name: 'Deep clean bathroom',
          description: 'Toilet, sink, mirror, floor',
          dueDate: nextWeek.toISOString(),
          assigneeId: state.members[2]?.id || state.currentUser.id,
          createdBy: state.currentUser.id,
          completed: false,
          credits: 20,
          createdAt: new Date().toISOString(),
        },
      ] : [];

      const demoWishList = [
        {
          id: generateId(),
          text: 'Get a new welcome mat',
          addedBy: state.currentUser.id,
          votes: [state.currentUser.id],
          createdAt: new Date().toISOString(),
        },
        {
          id: generateId(),
          text: 'Organize the pantry',
          addedBy: state.currentUser.id,
          votes: [],
          createdAt: new Date().toISOString(),
        },
      ];

      return {
        ...state,
        onboardingComplete: true,
        tasks: demoTasks,
        wishList: demoWishList,
      };
    }

    case 'ADD_TASK': {
      const task = {
        id: generateId(),
        ...action.payload,
        completed: false,
        createdBy: state.currentUser.id,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        tasks: [...state.tasks, task],
      };
    }

    case 'COMPLETE_TASK': {
      const updatedTasks = state.tasks.map(t =>
        t.id === action.payload.taskId
          ? {
              ...t,
              completed: true,
              completedBy: state.currentUser.id,
              completedAt: new Date().toISOString(),
            }
          : t
      );
      // Update current user's total credits (for cosmetic unlocks)
      const earnedCredits = state.tasks.find(t => t.id === action.payload.taskId)?.credits || 10;
      const updatedUser = {
        ...state.currentUser,
        totalCredits: (state.currentUser.totalCredits || 0) + earnedCredits,
      };
      const updatedMembers = state.members.map(m =>
        m.id === updatedUser.id ? updatedUser : m
      );
      return {
        ...state,
        tasks: updatedTasks,
        currentUser: updatedUser,
        members: updatedMembers,
      };
    }

    case 'ADD_WISH_LIST_ITEM': {
      const item = {
        id: generateId(),
        text: action.payload.text,
        addedBy: state.currentUser.id,
        votes: [state.currentUser.id],
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        wishList: [...state.wishList, item],
      };
    }

    case 'VOTE_WISH_LIST': {
      const updatedList = state.wishList.map(item => {
        if (item.id !== action.payload.itemId) return item;
        const hasVoted = item.votes.includes(state.currentUser.id);
        return {
          ...item,
          votes: hasVoted
            ? item.votes.filter(v => v !== state.currentUser.id)
            : [...item.votes, state.currentUser.id],
        };
      });
      return { ...state, wishList: updatedList };
    }

    case 'CONVERT_WISH_TO_TASK': {
      const wishItem = state.wishList.find(w => w.id === action.payload.itemId);
      if (!wishItem) return state;
      const task = {
        id: generateId(),
        name: wishItem.text,
        description: '',
        dueDate: action.payload.dueDate,
        assigneeId: null,
        createdBy: state.currentUser.id,
        completed: false,
        credits: 10,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        tasks: [...state.tasks, task],
        wishList: state.wishList.filter(w => w.id !== action.payload.itemId),
      };
    }

    case 'INVITE_MEMBER': {
      // Simulate sending invite — in prototype just show code
      return state;
    }

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, () => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('myLittleHouseState');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return getInitialState();
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('myLittleHouseState', JSON.stringify(state));
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
