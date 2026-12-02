/* Reset 66 — sinkron HP & laptop lewat Firebase (login Google + Firestore), memakai proyek Firebase yang sama dengan One for All.
   Kalau Firebase tidak bisa dimuat (misalnya sedang offline), app tetap jalan dengan data di perangkat. */
import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut
} from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js';

const fbApp = initializeApp(firebaseConfig, 'reset66');
const auth = getAuth(fbApp);
const db = getFirestore(fbApp);
let uid = null, unsub = null, timer = null, lastPushed = 0;

const R = () => window.R66;
const status = (p) => R() && R().status(p);
const ref = () => doc(db, 'users', uid, 'apps', 'reset66');
const localUpdated = () => (R().get() && R().get().updated) || Number(localStorage.getItem('r66-cleared-at') || 0);

function pesanGalat(e) {
  const code = (e && e.code) || '';
  if (code.includes('popup-closed')) return 'Jendela login ditutup sebelum selesai.';
  if (code.includes('network') || code === 'unavailable') return 'Sedang offline. Perubahan dikirim saat online lagi.';
  if (code.includes('unauthorized-domain')) return 'Alamat app ini belum diizinkan di Firebase.';
  if (code.includes('permission-denied')) return 'Aturan Firebase belum mengizinkan data Reset 66. Data tetap aman di perangkat ini.';
  return 'Sinkron sedang bermasalah. Data tetap aman di perangkat ini.';
}

async function push() {
  if (!uid) return;
  const S = R().get();
  const updated = S ? S.updated : Date.now();
  if (!S) localStorage.setItem('r66-cleared-at', String(updated));
  if (updated === lastPushed) return;
  lastPushed = updated;
  try { await setDoc(ref(), { json: S ? JSON.stringify(S) : '', updated }); status({ error: null }); }
  catch (e) { status({ error: pesanGalat(e) }); }
}

async function begin(user) {
  uid = user.uid;
  status({ status: 'on', user: { name: user.displayName, email: user.email }, error: null });
  try {
    const snap = await getDoc(ref());
    const v = snap.exists() ? snap.data() : null;
    if (v && v.updated > localUpdated()) { lastPushed = v.updated; R().apply(v.json ? JSON.parse(v.json) : null); }
    else if (R().get()) await push();
    unsub = onSnapshot(ref(), (s) => {
      const d = s.exists() ? s.data() : null;
      if (d && d.updated > localUpdated()) { lastPushed = d.updated; R().apply(d.json ? JSON.parse(d.json) : null); }
    }, (e) => status({ error: pesanGalat(e) }));
  } catch (e) { status({ error: pesanGalat(e) }); }
}

function stop() { if (unsub) unsub(); unsub = null; uid = null; lastPushed = 0; }

async function signIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try { status({ error: null }); await signInWithPopup(auth, provider); }
  catch (e) {
    const code = (e && e.code) || '';
    if (code.includes('popup-blocked') || code.includes('operation-not-supported') || code.includes('cancelled-popup')) await signInWithRedirect(auth, provider);
    else status({ error: pesanGalat(e) });
  }
}

async function logOut() { await push(); stop(); await signOut(auth); status({ status: 'off', user: null }); }

window.R66Sync = { signIn, signOut: logOut };
window.addEventListener('r66:saved', () => { clearTimeout(timer); timer = setTimeout(push, 800); });
getRedirectResult(auth).catch((e) => status({ error: pesanGalat(e) }));
onAuthStateChanged(auth, (user) => {
  if (user) { if (user.uid !== uid) begin(user); }
  else { stop(); status({ status: 'off', user: null }); }
});
