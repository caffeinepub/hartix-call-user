export interface HartixUser {
  id: string;
  email: string;
  username: string;
  password: string;
  trialStartDate: number;
  isPaid: boolean;
  paidUntil?: number;
  isHost: boolean;
}

export interface HartixMessage {
  id: string;
  senderId: string;
  senderUsername: string;
  text: string;
  timestamp: number;
}

const KEYS = {
  users: "hartix_users",
  messages: "hartix_messages",
  currentUser: "hartix_currentUser",
  stripeAccount: "hartix_stripeAccount",
  contacts: "hartix_contacts",
};

export function getUsers(): HartixUser[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.users) || "[]");
  } catch {
    return [];
  }
}

export function saveUsers(users: HartixUser[]): void {
  localStorage.setItem(KEYS.users, JSON.stringify(users));
}

export function getCurrentUser(): HartixUser | null {
  try {
    return JSON.parse(localStorage.getItem(KEYS.currentUser) || "null");
  } catch {
    return null;
  }
}

export function saveCurrentUser(user: HartixUser | null): void {
  localStorage.setItem(KEYS.currentUser, JSON.stringify(user));
}

export function getMessages(conversationId: string): HartixMessage[] {
  try {
    const all = JSON.parse(localStorage.getItem(KEYS.messages) || "{}");
    return all[conversationId] || [];
  } catch {
    return [];
  }
}

export function saveMessage(conversationId: string, msg: HartixMessage): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEYS.messages) || "{}");
    if (!all[conversationId]) all[conversationId] = [];
    all[conversationId].push(msg);
    localStorage.setItem(KEYS.messages, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function getContacts(userId: string): string[] {
  try {
    const all = JSON.parse(localStorage.getItem(KEYS.contacts) || "{}");
    return all[userId] || [];
  } catch {
    return [];
  }
}

export function addContact(userId: string, contactId: string): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEYS.contacts) || "{}");
    if (!all[userId]) all[userId] = [];
    if (!all[userId].includes(contactId)) all[userId].push(contactId);
    localStorage.setItem(KEYS.contacts, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function getStripeAccount(): string {
  return localStorage.getItem(KEYS.stripeAccount) || "";
}

export function saveStripeAccount(id: string): void {
  localStorage.setItem(KEYS.stripeAccount, id);
}

export function isTrialExpired(user: HartixUser): boolean {
  if (user.isHost) return false;
  if (user.isPaid && user.paidUntil && Date.now() < user.paidUntil)
    return false;
  const thirtyDays = 30 * 24 * 60 * 60 * 1000;
  return Date.now() - user.trialStartDate > thirtyDays;
}

export function getDaysRemaining(user: HartixUser): number {
  if (user.isHost) return 999;
  if (user.isPaid && user.paidUntil) {
    return Math.max(
      0,
      Math.ceil((user.paidUntil - Date.now()) / (24 * 60 * 60 * 1000)),
    );
  }
  const elapsed = Date.now() - user.trialStartDate;
  const thirtyDays = 30 * 24 * 60 * 60 * 1000;
  return Math.max(0, Math.ceil((thirtyDays - elapsed) / (24 * 60 * 60 * 1000)));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

// Seed some mock payment data
export function getMockPayments() {
  return [
    {
      username: "rahul_k",
      amount: 1,
      currency: "USD",
      timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
      status: "Paid",
    },
    {
      username: "priya_s",
      amount: 1,
      currency: "USD",
      timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000,
      status: "Paid",
    },
    {
      username: "john_d",
      amount: 1,
      currency: "USD",
      timestamp: Date.now() - 12 * 24 * 60 * 60 * 1000,
      status: "Paid",
    },
    {
      username: "meera_t",
      amount: 1,
      currency: "USD",
      timestamp: Date.now() - 18 * 24 * 60 * 60 * 1000,
      status: "Paid",
    },
    {
      username: "arjun_v",
      amount: 1,
      currency: "USD",
      timestamp: Date.now() - 25 * 24 * 60 * 60 * 1000,
      status: "Paid",
    },
  ];
}
