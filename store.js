/* Где хранятся записи семьи: имена, дневник и мерки. Остальной сайт знает только эти команды:
     store.can                     можно ли сейчас записывать
     store.watch(папка, список =>) показывает записи и всё, что в них меняется
     store.add(папка, данные), store.set(папка, id, данные), store.drop(папка, id)
     store.account                 вход для хозяина: on, show, near(), enter(), leave(). Есть только у Firebase
   Хранилищ два: внутри claude.ai записи лежат в базе самой страницы, на обычном хостинге в Firebase
   (настройки в firebase-config.js). Нет ни того, ни другого: openStore() отдаёт null, кнопок записи нет,
   а дневник из data.js виден как обычно. onChange вызывается, когда право записывать появилось или пропало. */
window.openStore = async onChange => {
  "use strict";
  const list = got => got.docs.map(d => ({ ...d.data(), key: d.id }));

  /* ---------- страница внутри claude.ai ---------- */
  const inClaude = async () => {
    const db = await window.claude?.use?.("db");
    if (!db) return null;
    const user = await window.claude.use("user").catch(() => null);
    let may = null;
    try { may = await user?.canEdit?.(); } catch { /* не сказали: решит первая запись */ }
    const store = {
      can: may !== false,
      watch: (col, show) => db.collection(col).onSnapshot(got => show(list(got)), () => { store.can = false; onChange(); }),
      add: (col, data) => db.collection(col).add(data),
      set: (col, id, data) => db.doc(`${col}/${id}`).set(data),
      drop: (col, id) => db.doc(`${col}/${id}`).delete()
    };
    return store;
  };

  /* ---------- обычный хостинг: Firebase ----------
     Гостю грузится только маленькая читающая часть, кнопки входа он не видит: окно Google показывает почту хозяина.
     Кнопка появляется внизу страницы по семейному адресу, с ?family в конце, и там, где хозяин уже вошёл. */
  const inFirebase = async () => {
    const conf = window.FIREBASE;
    if (!conf || Object.values(conf.web).some(v => !v || v === "ВСТАВИТЬ")) return null;
    const from = part => import(`https://www.gstatic.com/firebasejs/13.5.1/firebase-${part}.js`);
    const [{ initializeApp }, fs] = await Promise.all([from("app"), from("firestore-lite")]);
    const app = initializeApp(conf.web), db = fs.getFirestore(app), shows = {};
    const load = async col => { try { shows[col]?.(list(await fs.getDocs(fs.collection(db, col)))); } catch { /* не дочитали: на экране то, что было */ } };
    const flag = "ulitki-family";
    const remember = on => { try { if (on) localStorage.setItem(flag, "1"); else localStorage.removeItem(flag); } catch { /* войдёт ещё раз */ } };
    const been = () => { try { return localStorage.getItem(flag) === "1"; } catch { return false; } };
    const home = new URLSearchParams(location.search).has("family") || been();

    let ready = null;
    const met = user => {
      store.account.on = Boolean(user);
      store.can = Boolean(user) && (!conf.owner || user.uid === conf.owner);
      onChange();
    };
    const auth = () => ready ??= from("auth").then(m => new Promise(done => {
      const a = m.getAuth(app);
      m.onAuthStateChanged(a, user => { met(user); done({ m, a }); });
    })).catch(e => { ready = null; throw e; });

    const store = {
      can: false,
      watch: (col, show) => { shows[col] = show; load(col); },
      add: async (col, data) => { await fs.addDoc(fs.collection(db, col), data); await load(col); },
      set: async (col, id, data) => { await fs.setDoc(fs.doc(db, col, id), data); await load(col); },
      drop: async (col, id) => { await fs.deleteDoc(fs.doc(db, col, id)); await load(col); },
      account: {
        on: false,
        show: home,
        near: () => { auth().catch(() => {}); },
        enter: async () => {
          const { m, a } = await auth();
          const google = new m.GoogleAuthProvider();
          google.setCustomParameters({ prompt: "select_account" });
          const { user } = await m.signInWithPopup(a, google);
          met(user);
          if (!store.can) { await m.signOut(a); throw Object.assign(new Error("not the owner"), { code: "permission-denied" }); }
          remember(true);
        },
        leave: async () => { const { m, a } = await auth(); await m.signOut(a); met(null); remember(false); }
      }
    };
    if (home) store.account.near();
    return store;
  };

  for (const open of [inClaude, inFirebase]) {
    try { const store = await open(); if (store) return store; } catch { /* не открылось: пробуем следующее */ }
  }
  return null;
};
