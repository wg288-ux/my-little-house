// lib/store.js
// Central in-memory data store for the prototype

export const AVATAR_TYPES = [
  { id: 'cat', emoji: '🐱', label: 'Cat' },
  { id: 'dog', emoji: '🐶', label: 'Dog' },
  { id: 'bunny', emoji: '🐰', label: 'Bunny' },
  { id: 'bear', emoji: '🐻', label: 'Bear' },
];

export const COLORS = [
  { id: 'sage', value: '#7fad8a', label: 'Sage' },
  { id: 'blush', value: '#f5c4a8', label: 'Blush' },
  { id: 'sky', value: '#b8dff0', label: 'Sky' },
  { id: 'sun', value: '#f9da74', label: 'Sun' },
  { id: 'lavender', value: '#c9b8f0', label: 'Lavender' },
];

export const OUTFITS = [
  { id: 'none', label: 'None', free: true },
  { id: 'chef', label: '👨‍🍳 Chef', free: true },
  { id: 'casual', label: '👕 Casual', free: true },
  { id: 'astronaut', label: '🧑‍🚀 Astronaut', cost: 50 },
  { id: 'wizard', label: '🧙 Wizard', cost: 75 },
];

export const CREDIT_VALUES = {
  easy: 5,
  medium: 10,
  hard: 20,
};

export const WEEKLY_GOAL = 100;

// Initial mock data
export function getInitialState() {
  return {
    // Onboarding state
    onboardingComplete: false,
    currentStep: 1, // 1=account, 2=household, 3=avatar, 4=invite

    // Current user
    currentUser: null,

    // Household
    household: null,
    inviteCode: null,

    // Members
    members: [],

    // Tasks
    tasks: [],

    // Wish list
    wishList: [],
  };
}

export function generateInviteCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

// Get task status
export function getTaskStatus(task) {
  const now = new Date();
  const due = new Date(task.dueDate);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());

  if (task.completed) return 'completed';
  if (dueDay < today) return 'overdue';
  if (dueDay.getTime() === today.getTime()) return 'due-today';
  return 'upcoming';
}

// Weekly credits for household
export function getWeeklyCredits(tasks, members) {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  return tasks
    .filter(t => t.completed && new Date(t.completedAt) >= startOfWeek)
    .reduce((sum, t) => sum + (t.credits || 10), 0);
}

// Get credits per member this week
export function getMemberWeeklyCredits(tasks, memberId) {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  return tasks
    .filter(t => t.completed && t.completedBy === memberId && new Date(t.completedAt) >= startOfWeek)
    .reduce((sum, t) => sum + (t.credits || 10), 0);
}

// Get total credits for a member (all time)
export function getMemberTotalCredits(tasks, memberId) {
  return tasks
    .filter(t => t.completed && t.completedBy === memberId)
    .reduce((sum, t) => sum + (t.credits || 10), 0);
}

// AI-suggested starter tasks based on day of week
export function getAISuggestedTask() {
  const day = new Date().getDay();
  const suggestions = [
    { name: 'Take out recycling', description: 'Sunday is recycling day!', difficulty: 'easy' },
    { name: 'Vacuum living room', description: 'Start the week fresh 🏠', difficulty: 'medium' },
    { name: 'Wipe down kitchen counters', description: 'Quick daily reset', difficulty: 'easy' },
    { name: 'Clean bathroom sink', description: 'Midweek refresh', difficulty: 'easy' },
    { name: 'Sweep floors', description: 'Keep the house tidy', difficulty: 'easy' },
    { name: 'Clean fridge', description: 'Friday fridge cleanout!', difficulty: 'medium' },
    { name: 'Deep clean kitchen', description: 'Weekend deep clean time', difficulty: 'hard' },
  ];
  return suggestions[day];
}
