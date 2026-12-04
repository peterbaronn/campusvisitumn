// Firebase Modular SDK pinned to exact version 10.14.1 (static ESM CDN imports do not support <script integrity> universally across browsers)
import {
  initializeApp,
  deleteApp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  setPersistence,
  inMemoryPersistence,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getDatabase,
  ref,
  onValue,
  get,
  set,
  push,
  update,
  remove,
  runTransaction,
  query,
  orderByChild,
  limitToLast
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

import { workspaceConfig } from './workspace-config.js';

const firebaseConfig = await workspaceConfig;

let MASTER_UID = null;
let PRIMARY_LEGACY_ADMIN_UID = null;
let LEGACY_ADMIN_UIDS = [];
let LEGACY_KNOWN_ACCOUNTS = [];

function clearWorkspaceAccess() {
  MASTER_UID = null;
  PRIMARY_LEGACY_ADMIN_UID = null;
  LEGACY_ADMIN_UIDS = [];
  LEGACY_KNOWN_ACCOUNTS = [];
}

async function fetchWorkspaceAccess(user) {
  const token = await user.getIdToken();
  const response = await fetch('./api/workspace-config', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('Hak akses Camvis belum bisa diverifikasi.');
  return response.json();
}

function applyWorkspaceAccess(access) {
  MASTER_UID = access.masterUid;
  PRIMARY_LEGACY_ADMIN_UID = access.primaryLegacyAdminUid;
  LEGACY_ADMIN_UIDS = access.legacyAdminUids;
  LEGACY_KNOWN_ACCOUNTS = access.legacyKnownAccounts;
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export {
  MASTER_UID,
  PRIMARY_LEGACY_ADMIN_UID,
  LEGACY_ADMIN_UIDS,
  LEGACY_KNOWN_ACCOUNTS,
  clearWorkspaceAccess,
  fetchWorkspaceAccess,
  applyWorkspaceAccess,
  firebaseConfig,
  app,
  auth,
  db,
  initializeApp,
  deleteApp,
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  setPersistence,
  inMemoryPersistence,
  signOut,
  onAuthStateChanged,
  ref,
  onValue,
  get,
  set,
  push,
  update,
  remove,
  runTransaction,
  query,
  orderByChild,
  limitToLast
};
