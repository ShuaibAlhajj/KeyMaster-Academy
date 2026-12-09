(() => {
  const KEY = "keymaster-academy-v1";
  const initial = () => ({
    version: 1, settings: {uiLanguage:"en", theme:"light", targetMinutes:10, practiceLanguage:"en", layout:"en", currentTrack:"en", currentLevel:0},
    tracks: {en:{completed:[],streaks:{},attempts:{}},ar:{completed:[],streaks:{},attempts:{}}},
    sessions: [], keys: {}, completedShortcuts:[], lastPracticeDate:null, streak:0, totalSeconds:0, xp:0
  });
  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    const defaults=initial();
    state = saved && saved.version === 1 ? {...defaults, ...saved, settings:{...defaults.settings,...saved.settings},tracks:{en:{...defaults.tracks.en,...saved.tracks?.en,attempts:saved.tracks?.en?.attempts||{}},ar:{...defaults.tracks.ar,...saved.tracks?.ar,attempts:saved.tracks?.ar?.attempts||{}}},keys:saved.keys||{},sessions:saved.sessions||[],completedShortcuts:saved.completedShortcuts||[]} : defaults;
  } catch (error) {
    console.warn("KeyMaster could not read saved progress; starting a fresh local profile.", error);
    state = initial();
  }
  const persist = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (error) { console.error("KeyMaster could not save progress to localStorage.", error); }
  };
  window.KMStorage = {
    get: () => state,
    updateSettings(values) { state.settings = {...state.settings,...values}; persist(); },
    getKey(char) { return state.keys[char] || {attempts:0,correct:0,errors:0,streak:0,mastered:false,lastPracticed:null,reviews:0}; },
    recordKey(char, correct) {
      if (!char || char === " ") return;
      const item = this.getKey(char); item.attempts++; item.lastPracticed = new Date().toISOString();
      if (correct) { item.correct++; item.streak++; if(item.streak===3)item.reviews++; item.mastered = item.correct >= 8 && item.streak >= 3 && item.correct/item.attempts >= .9; }
      else { item.errors++; item.streak = 0; item.mastered = false; }
      item.accuracy = item.attempts ? item.correct/item.attempts : 0; item.difficulty = Math.max(0,Math.min(1,1-item.accuracy+Math.min(item.errors,8)/16));
      item.nextReview = new Date(Date.now() + [0,1,3,7,14][Math.min(item.reviews,4)]*86400000).toISOString();
      state.keys[char]=item; persist();
    },
    completeLesson(language, id, result) {
      const track=state.tracks[language]; track.attempts[id]=(track.attempts[id]||0)+1;
      track.streaks[id]=result && result.accuracy>=95 ? (track.streaks[id]||0)+1 : 0;
      if(track.streaks[id]>=2&&!track.completed.includes(`${id}:mastered`)) track.completed.push(`${id}:mastered`);
      persist();
    },
    markShortcut(id) { if(!state.completedShortcuts.includes(id)){state.completedShortcuts.push(id);persist()} },
    recordSession(session) {
      const today = new Date().toISOString().slice(0,10), yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
      state.streak = state.lastPracticeDate===today ? state.streak : (state.lastPracticeDate===yesterday ? state.streak+1 : 1);
      state.lastPracticeDate=today; state.totalSeconds+=session.duration; state.xp+=Math.max(1,Math.round(session.correct/5));
      state.sessions.unshift({...session,date:new Date().toISOString()}); state.sessions=state.sessions.slice(0,100); persist();
    },
    export() { return JSON.stringify(state,null,2); },
    reset() { state=initial(); persist(); },
    persist
  };
})();
