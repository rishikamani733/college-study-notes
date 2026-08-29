const STORAGE_KEY = 'studyMateCollegeApp';

const els = {
  authScreen: document.getElementById('authScreen'),
  appShell: document.getElementById('appShell'),
  loginForm: document.getElementById('loginForm'),
  registerForm: document.getElementById('registerForm'),
  logoutBtn: document.getElementById('logoutBtn'),
  themeToggle: document.getElementById('themeToggle'),
  themeSwitchButton: document.getElementById('themeSwitchButton'),
  addReminderBtn: document.getElementById('addReminderBtn'),
  headerTitle: document.getElementById('headerTitle'),
  headerUserName: document.getElementById('headerUserName'),
  headerUserEmail: document.getElementById('headerUserEmail'),
  headerAvatar: document.getElementById('headerAvatar'),
  toast: document.getElementById('toast'),
  navItems: Array.from(document.querySelectorAll('.nav-item')),
  pages: Array.from(document.querySelectorAll('.page')),
  subjectForm: document.getElementById('subjectForm'),
  subjectName: document.getElementById('subjectName'),
  subjectSemester: document.getElementById('subjectSemester'),
  subjectGrid: document.getElementById('subjectsGrid'),
  notesSearch: document.getElementById('notesSearch'),
  notesSubjectFilter: document.getElementById('notesSubjectFilter'),
  notesSemesterFilter: document.getElementById('notesSemesterFilter'),
  notesSort: document.getElementById('notesSort'),
  notesList: document.getElementById('notesList'),
  favoritesList: document.getElementById('favoritesList'),
  noteForm: document.getElementById('noteForm'),
  noteId: document.getElementById('noteId'),
  noteTitle: document.getElementById('noteTitle'),
  noteSubject: document.getElementById('noteSubject'),
  noteSemester: document.getElementById('noteSemester'),
  noteTopic: document.getElementById('noteTopic'),
  noteContent: document.getElementById('noteContent'),
  noteFavorite: document.getElementById('noteFavorite'),
  noteFormTitle: document.getElementById('noteFormTitle'),
  resetNoteForm: document.getElementById('resetNoteForm'),
  flashcardForm: document.getElementById('flashcardForm'),
  flashcardFront: document.getElementById('flashcardFront'),
  flashcardBack: document.getElementById('flashcardBack'),
  flashcardsList: document.getElementById('flashcardsList'),
  taskForm: document.getElementById('taskForm'),
  taskText: document.getElementById('taskText'),
  taskList: document.getElementById('taskList'),
  progressList: document.getElementById('progressList'),
  profileInfo: document.getElementById('profileInfo'),
  reminderForm: document.getElementById('reminderForm'),
  reminderText: document.getElementById('reminderText'),
  reminderDate: document.getElementById('reminderDate'),
  recentNotesList: document.getElementById('recentNotesList'),
  upcomingRemindersList: document.getElementById('upcomingRemindersList'),
  totalSubjectsValue: document.getElementById('totalSubjectsValue'),
  totalNotesValue: document.getElementById('totalNotesValue'),
  favoriteNotesValue: document.getElementById('favoriteNotesValue'),
  reminderCountValue: document.getElementById('reminderCountValue')
};

let state = loadState();
let activeRoute = 'dashboard';

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 9)}`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      console.error('Failed to parse local storage state', error);
    }
  }

  return {
    currentUserId: null,
    settings: { theme: 'light' },
    users: [],
    subjects: [],
    notes: [],
    flashcards: [],
    tasks: [],
    reminders: [],
    progress: []
  };
}

function getCurrentUser() {
  return state.users.find(user => user.id === state.currentUserId) || null;
}

function getCurrentUserSubjects() {
  return state.subjects.filter(subject => subject.studentId === state.currentUserId);
}

function getCurrentUserNotes() {
  return state.notes.filter(note => note.studentId === state.currentUserId);
}

function getCurrentUserFlashcards() {
  return state.flashcards.filter(card => card.studentId === state.currentUserId);
}

function getCurrentUserTasks() {
  return state.tasks.filter(task => task.studentId === state.currentUserId);
}

function getCurrentUserReminders() {
  return state.reminders.filter(reminder => reminder.studentId === state.currentUserId);
}

function getCurrentUserProgress() {
  return state.progress.filter(entry => entry.studentId === state.currentUserId);
}

function getSubjectById(subjectId) {
  return state.subjects.find(subject => subject.id === subjectId && subject.studentId === state.currentUserId) || null;
}

function getInitialSubjects() {
  return [
    'Mathematics',
    'Python',
    'C Programming',
    'Data Structures',
    'Operating Systems',
    'Database Management',
    'Computer Networks'
  ];
}

function seedUserProfile(userId) {
  const subjects = getInitialSubjects();
  const subjectEntries = subjects.map((name, index) => ({
    id: generateId('subject'),
    studentId: userId,
    name,
    semester: (index % 4) + 1
  }));

  const sampleNotes = [
    {
      id: generateId('note'),
      studentId: userId,
      title: 'Algebra Revision Sheet',
      subjectId: subjectEntries[0].id,
      semester: 1,
      topic: 'Functions',
      content: 'Key revision points: linear equations, domain and range, function notation, and graph transformations.',
      favorite: true,
      createdAt: new Date().toISOString()
    },
    {
      id: generateId('note'),
      studentId: userId,
      title: 'Python Loops Cheat Sheet',
      subjectId: subjectEntries[1].id,
      semester: 2,
      topic: 'Flow Control',
      content: 'Use for loops for iteration, while loops for conditional repetition, and nested loops for matrix-style problems.',
      favorite: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
    },
    {
      id: generateId('note'),
      studentId: userId,
      title: 'Data Structures Summary',
      subjectId: subjectEntries[3].id,
      semester: 3,
      topic: 'Trees',
      content: 'Binary search trees store ordered data and improve lookup time. Review traversal methods: inorder, preorder, postorder.',
      favorite: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString()
    }
  ];

  const flashcards = [
    { id: generateId('card'), studentId: userId, front: 'What is a stack?', back: 'A linear data structure following LIFO order.' },
    { id: generateId('card'), studentId: userId, front: 'What is a pointer?', back: 'A variable that stores the memory address of another variable.' },
    { id: generateId('card'), studentId: userId, front: 'What does SQL stand for?', back: 'Structured Query Language.' }
  ];

  const tasks = [
    { id: generateId('task'), studentId: userId, text: 'Complete Python assignment', done: false },
    { id: generateId('task'), studentId: userId, text: 'Prepare for mathematics quiz', done: true },
    { id: generateId('task'), studentId: userId, text: 'Review data structures notes', done: false }
  ];

  const reminders = [
    { id: generateId('reminder'), studentId: userId, text: 'Submit DBMS assignment', date: new Date(Date.now() + 1000 * 60 * 60 * 20).toISOString() },
    { id: generateId('reminder'), studentId: userId, text: 'Study for OS test', date: new Date(Date.now() + 1000 * 60 * 60 * 50).toISOString() }
  ];

  const progress = subjectEntries.map((subject, index) => ({
    id: generateId('progress'),
    studentId: userId,
    subjectId: subject.id,
    value: 45 + index * 12
  }));

  state.subjects.push(...subjectEntries);
  state.notes.push(...sampleNotes);
  state.flashcards.push(...flashcards);
  state.tasks.push(...tasks);
  state.reminders.push(...reminders);
  state.progress.push(...progress);
}

function showToast(message) {
  const toast = els.toast;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timerId);
  showToast.timerId = setTimeout(() => toast.classList.remove('show'), 2200);
}

function setTheme(theme) {
  state.settings.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = theme === 'dark' ? '☀️' : '🌙';
  els.themeToggle.textContent = icon;
  els.themeSwitchButton.textContent = theme === 'dark' ? 'Use light mode' : 'Use dark mode';
  saveState();
}

function toggleTheme() {
  const next = state.settings.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
}

function showPage(route) {
  activeRoute = route;
  els.navItems.forEach(item => item.classList.toggle('active', item.dataset.route === route));
  els.pages.forEach(page => page.classList.toggle('active', page.id === `${route}Page`));
  const titleMap = {
    dashboard: 'Dashboard',
    subjects: 'Subjects',
    notes: 'Notes',
    favorites: 'Favorites',
    flashcards: 'Flashcards',
    tasks: 'To-Do List',
    progress: 'Study Progress',
    profile: 'Profile',
    settings: 'Settings'
  };
  els.headerTitle.textContent = titleMap[route] || 'Dashboard';
}

function showAuth() {
  els.authScreen.classList.remove('hidden');
  els.appShell.classList.add('hidden');
}

function showApp() {
  const user = getCurrentUser();
  if (!user) return showAuth();

  els.authScreen.classList.add('hidden');
  els.appShell.classList.remove('hidden');

  const initial = (user.name || 'Student').trim();
  els.headerUserName.textContent = initial;
  els.headerUserEmail.textContent = user.email;
  els.headerAvatar.textContent = initial.charAt(0).toUpperCase();
  setTheme(state.settings.theme || 'light');
  renderAll();
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function renderSubjectOptions() {
  const subjectList = getCurrentUserSubjects();
  const subjectOptions = subjectList
    .map(subject => `<option value="${subject.id}">${subject.name}</option>`)
    .join('');

  els.noteSubject.innerHTML = subjectOptions || '<option value="">No subjects yet</option>';

  const filterOptions = ['<option value="all">All subjects</option>']
    .concat(subjectList.map(subject => `<option value="${subject.id}">${subject.name}</option>`))
    .join('');
  els.notesSubjectFilter.innerHTML = filterOptions;

  if (!subjectList.length) {
    els.noteSubject.value = '';
  }
}

function renderDashboard() {
  const subjects = getCurrentUserSubjects();
  const notes = getCurrentUserNotes();
  const reminders = getCurrentUserReminders();

  els.totalSubjectsValue.textContent = subjects.length;
  els.totalNotesValue.textContent = notes.length;
  els.favoriteNotesValue.textContent = notes.filter(note => note.favorite).length;
  els.reminderCountValue.textContent = reminders.length;

  const recentNotes = [...notes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
  els.recentNotesList.innerHTML = recentNotes.length
    ? recentNotes.map(note => {
        const subject = getSubjectById(note.subjectId);
        return `
          <div class="list-item">
            <div>
              <h4>${note.title}</h4>
              <p>${subject ? subject.name : 'General'} • ${new Date(note.createdAt).toLocaleDateString()}</p>
            </div>
            <button class="text-btn" data-route="notes">Open</button>
          </div>
        `;
      }).join('')
    : '<div class="list-item"><div><h4>No notes yet</h4><p>Create your first study note.</p></div></div>';

  const upcoming = [...reminders].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3);
  els.upcomingRemindersList.innerHTML = upcoming.length
    ? upcoming.map(reminder => `
        <div class="list-item">
          <div>
            <h4>${reminder.text}</h4>
            <p>${new Date(reminder.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
          </div>
          <button class="delete-btn" data-reminder-delete="${reminder.id}">Remove</button>
        </div>
      `).join('')
    : '<div class="list-item"><div><h4>No reminders</h4><p>Create a reminder for your next task.</p></div></div>';
}

function renderSubjects() {
  const subjects = getCurrentUserSubjects();
  els.subjectGrid.innerHTML = subjects.length
    ? subjects.map(subject => {
        const notesCount = getCurrentUserNotes().filter(note => note.subjectId === subject.id).length;
        return `
          <div class="subject-card">
            <div class="subject-head">
              <h4>${subject.name}</h4>
              <span class="badge">Sem ${subject.semester}</span>
            </div>
            <p class="meta-line"><strong>${notesCount}</strong> notes</p>
            <button class="delete-btn" data-subject-delete="${subject.id}">Delete</button>
          </div>
        `;
      }).join('')
    : '<div class="subject-card"><h4>No subjects yet</h4><p>Add your first course.</p></div>';
}

function renderNotes() {
  const notes = getCurrentUserNotes();
  const query = els.notesSearch.value.trim().toLowerCase();
  const selectedSubject = els.notesSubjectFilter.value;
  const selectedSemester = els.notesSemesterFilter.value;
  const sortMode = els.notesSort.value;

  const filteredNotes = notes.filter(note => {
    const subject = getSubjectById(note.subjectId);
    const matchesQuery = !query || note.title.toLowerCase().includes(query) || note.topic.toLowerCase().includes(query) || note.content.toLowerCase().includes(query);
    const matchesSubject = selectedSubject === 'all' || note.subjectId === selectedSubject;
    const matchesSemester = selectedSemester === 'all' || String(note.semester) === selectedSemester;
    return matchesQuery && matchesSubject && matchesSemester && subject;
  });

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortMode === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortMode === 'alpha') return a.title.localeCompare(b.title);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  els.notesList.innerHTML = sortedNotes.length
    ? sortedNotes.map(note => {
        const subject = getSubjectById(note.subjectId);
        return `
          <div class="note-card">
            <div class="note-head">
              <h4>${note.title}</h4>
              <button class="favorite-toggle ${note.favorite ? 'active' : ''}" data-note-favorite="${note.id}" aria-label="Toggle favorite">${note.favorite ? '★' : '☆'}</button>
            </div>
            <div class="category-pills">
              <span class="badge">${subject ? subject.name : 'General'}</span>
              <span class="badge">Sem ${note.semester}</span>
              <span class="badge">${note.topic}</span>
            </div>
            <p>${note.content.slice(0, 120)}${note.content.length > 120 ? '...' : ''}</p>
            <div class="meta-line">
              <small>${new Date(note.createdAt).toLocaleDateString()}</small>
            </div>
            <div class="note-actions">
              <button class="note-action" data-note-view="${note.id}">View</button>
              <button class="note-action" data-note-edit="${note.id}">Edit</button>
              <button class="delete-btn" data-note-delete="${note.id}">Delete</button>
            </div>
          </div>
        `;
      }).join('')
    : '<div class="note-card"><h4>No notes found</h4><p>Try a different keyword or add a new note.</p></div>';

  els.favoritesList.innerHTML = getCurrentUserNotes().filter(note => note.favorite).length
    ? getCurrentUserNotes().filter(note => note.favorite).map(note => {
        const subject = getSubjectById(note.subjectId);
        return `
          <div class="note-card">
            <div class="note-head">
              <h4>${note.title}</h4>
              <span class="badge">★ Favorite</span>
            </div>
            <div class="category-pills">
              <span class="badge">${subject ? subject.name : 'General'}</span>
              <span class="badge">${note.topic}</span>
            </div>
            <p>${note.content.slice(0, 160)}${note.content.length > 160 ? '...' : ''}</p>
            <div class="note-actions">
              <button class="note-action" data-note-view="${note.id}">Read</button>
              <button class="delete-btn" data-note-delete="${note.id}">Remove</button>
            </div>
          </div>
        `;
      }).join('')
    : '<div class="note-card"><h4>No favorites yet</h4><p>Mark important notes as favorites.</p></div>';
}

function renderFlashcards() {
  const cards = getCurrentUserFlashcards();
  els.flashcardsList.innerHTML = cards.length
    ? cards.map(card => `
        <div class="flashcard-card" data-flashcard-card="${card.id}">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <strong>${card.front}</strong>
            </div>
            <div class="flashcard-face flashcard-back">
              <span>${card.back}</span>
            </div>
          </div>
          <div class="flashcard-actions">
            <button class="note-action" data-flashcard-toggle="${card.id}">Flip</button>
            <button class="delete-btn" data-flashcard-delete="${card.id}">Delete</button>
          </div>
        </div>
      `).join('')
    : '<div class="note-card"><h4>No flashcards</h4><p>Add a new card to practice.</p></div>';
}

function renderTasks() {
  const tasks = getCurrentUserTasks();
  els.taskList.innerHTML = tasks.length
    ? tasks.map(task => `
        <div class="task-item ${task.done ? 'done' : ''}" data-task-id="${task.id}">
          <div class="task-row">
            <input class="task-check" type="checkbox" data-task-toggle="${task.id}" ${task.done ? 'checked' : ''} />
            <span class="task-text">${task.text}</span>
          </div>
          <div class="task-actions">
            <button class="delete-btn" data-task-delete="${task.id}">Delete</button>
          </div>
        </div>
      `).join('')
    : '<div class="task-item"><div class="task-row"><span class="task-text">No tasks yet</span></div></div>';
}

function renderProgress() {
  const subjects = getCurrentUserSubjects();
  const entries = subjects.map(subject => {
    const progressEntry = getCurrentUserProgress().find(entry => entry.subjectId === subject.id);
    return {
      subject,
      value: progressEntry ? progressEntry.value : 0
    };
  });

  els.progressList.innerHTML = entries.length
    ? entries.map(({ subject, value }) => `
        <div class="progress-item">
          <div class="progress-header">
            <strong>${subject.name}</strong>
            <span>${value}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${value}%"></div>
          </div>
          <input type="range" min="0" max="100" value="${value}" data-progress-update="${subject.id}" />
        </div>
      `).join('')
    : '<div class="progress-item"><strong>No subjects yet</strong></div>';
}

function renderProfile() {
  const user = getCurrentUser();
  if (!user) return;

  const notes = getCurrentUserNotes();
  const favorites = notes.filter(note => note.favorite).length;
  const subjectCount = getCurrentUserSubjects().length;

  els.profileInfo.innerHTML = `
    <div class="profile-top">
      <div class="avatar">${user.name.charAt(0).toUpperCase()}</div>
      <div>
        <h3>${user.name}</h3>
        <p>${user.email}</p>
      </div>
    </div>
    <div class="profile-stats">
      <div class="mini-stat">
        <strong>${subjectCount}</strong>
        <small>Subjects</small>
      </div>
      <div class="mini-stat">
        <strong>${notes.length}</strong>
        <small>Notes</small>
      </div>
      <div class="mini-stat">
        <strong>${favorites}</strong>
        <small>Favorites</small>
      </div>
    </div>
  `;
}

function renderAll() {
  renderSubjectOptions();
  renderDashboard();
  renderSubjects();
  renderNotes();
  renderFlashcards();
  renderTasks();
  renderProgress();
  renderProfile();
  showPage(activeRoute);
}

function resetNoteForm() {
  els.noteForm.reset();
  els.noteId.value = '';
  els.noteFormTitle.textContent = 'Create note';
  renderSubjectOptions();
}

function openNoteEditor(noteId) {
  const note = getCurrentUserNotes().find(item => item.id === noteId);
  if (!note) return;

  els.noteId.value = note.id;
  els.noteTitle.value = note.title;
  els.noteSubject.value = note.subjectId;
  els.noteSemester.value = String(note.semester);
  els.noteTopic.value = note.topic;
  els.noteContent.value = note.content;
  els.noteFavorite.checked = note.favorite;
  els.noteFormTitle.textContent = 'Edit note';
  showPage('notes');
}

function openNoteView(noteId) {
  const note = getCurrentUserNotes().find(item => item.id === noteId);
  if (!note) return;

  const subject = getSubjectById(note.subjectId);
  const message = `
    <div class="card" style="padding: 1.2rem; margin-top: 1rem;">
      <div class="panel-header">
        <h3>${note.title}</h3>
        <button class="ghost-btn" data-note-close-view="true">Close</button>
      </div>
      <div class="category-pills">
        <span class="badge">${subject ? subject.name : 'General'}</span>
        <span class="badge">Sem ${note.semester}</span>
        <span class="badge">${note.topic}</span>
      </div>
      <p style="margin-top: 1rem; line-height: 1.8;">${note.content.replace(/\n/g, '<br>')}</p>
    </div>
  `;
  const existing = document.querySelector('[data-note-modal]');
  if (existing) existing.remove();
  const wrapper = document.createElement('div');
  wrapper.dataset.noteModal = 'true';
  wrapper.innerHTML = message;
  document.querySelector('.main-panel').appendChild(wrapper);

  document.querySelector('[data-note-close-view]').addEventListener('click', () => wrapper.remove());
}

function attachAuthListeners() {
  document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.authTab;
      document.querySelectorAll('.tab-btn').forEach(tab => tab.classList.toggle('active', tab === button));
      document.getElementById('loginForm').classList.toggle('active', target === 'login');
      document.getElementById('registerForm').classList.toggle('active', target === 'register');
    });
  });

  els.loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!validateEmail(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    const user = state.users.find(item => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!user) {
      showToast('Invalid login details. Please try again.');
      return;
    }

    state.currentUserId = user.id;
    saveState();
    showApp();
    showToast(`Welcome back, ${user.name}!`);
  });

  els.registerForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    if (name.length < 2) {
      showToast('Name should be at least 2 characters long.');
      return;
    }

    if (!validateEmail(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      showToast('Password must be at least 6 characters.');
      return;
    }

    if (state.users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
      showToast('This email is already registered.');
      return;
    }

    const newUser = {
      id: generateId('user'),
      name,
      email: email.toLowerCase(),
      password
    };

    state.users.push(newUser);
    state.currentUserId = newUser.id;
    seedUserProfile(newUser.id);
    saveState();
    showApp();
    showToast('Registration successful. Your study dashboard is ready.');
  });

  els.logoutBtn.addEventListener('click', () => {
    state.currentUserId = null;
    saveState();
    showAuth();
    els.loginForm.reset();
    els.registerForm.reset();
  });

  els.themeToggle.addEventListener('click', toggleTheme);
  els.themeSwitchButton.addEventListener('click', toggleTheme);
  els.addReminderBtn.addEventListener('click', () => showPage('settings'));
}

function attachAppListeners() {
  els.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const route = item.dataset.route;
      showPage(route);
    });
  });

  document.body.addEventListener('click', event => {
    const routeButton = event.target.closest('[data-route]');
    if (routeButton) {
      showPage(routeButton.dataset.route);
      return;
    }

    const noteFavorite = event.target.closest('[data-note-favorite]');
    if (noteFavorite) {
      const note = getCurrentUserNotes().find(item => item.id === noteFavorite.dataset.noteFavorite);
      if (!note) return;
      note.favorite = !note.favorite;
      saveState();
      renderAll();
      showToast(note.favorite ? 'Note added to favorites.' : 'Note removed from favorites.');
      return;
    }

    const noteEdit = event.target.closest('[data-note-edit]');
    if (noteEdit) {
      openNoteEditor(noteEdit.dataset.noteEdit);
      return;
    }

    const noteView = event.target.closest('[data-note-view]');
    if (noteView) {
      openNoteView(noteView.dataset.noteView);
      return;
    }

    const noteDelete = event.target.closest('[data-note-delete]');
    if (noteDelete) {
      state.notes = state.notes.filter(item => item.id !== noteDelete.dataset.noteDelete || item.studentId !== state.currentUserId);
      saveState();
      renderAll();
      showToast('Note deleted.');
      return;
    }

    const flashcardDelete = event.target.closest('[data-flashcard-delete]');
    if (flashcardDelete) {
      state.flashcards = state.flashcards.filter(item => item.id !== flashcardDelete.dataset.flashcardDelete || item.studentId !== state.currentUserId);
      saveState();
      renderAll();
      showToast('Flashcard deleted.');
      return;
    }

    const flashcardToggle = event.target.closest('[data-flashcard-toggle]');
    if (flashcardToggle) {
      const card = document.querySelector(`[data-flashcard-card="${flashcardToggle.dataset.flashcardToggle}"]`);
      if (card) {
        card.classList.toggle('flipped');
      }
      return;
    }

    const taskToggle = event.target.closest('[data-task-toggle]');
    if (taskToggle) {
      const task = getCurrentUserTasks().find(item => item.id === taskToggle.dataset.taskToggle);
      if (!task) return;
      task.done = !task.done;
      saveState();
      renderTasks();
      showToast(task.done ? 'Task marked done.' : 'Task marked active.');
      return;
    }

    const taskDelete = event.target.closest('[data-task-delete]');
    if (taskDelete) {
      state.tasks = state.tasks.filter(item => item.id !== taskDelete.dataset.taskDelete || item.studentId !== state.currentUserId);
      saveState();
      renderTasks();
      showToast('Task removed.');
      return;
    }

    const progressUpdate = event.target.closest('[data-progress-update]');
    if (progressUpdate) {
      const subjectId = progressUpdate.dataset.progressUpdate;
      const entry = getCurrentUserProgress().find(item => item.subjectId === subjectId);
      if (entry) {
        entry.value = Number(progressUpdate.value);
        saveState();
        renderProgress();
      }
      return;
    }

    const subjectDelete = event.target.closest('[data-subject-delete]');
    if (subjectDelete) {
      const subjectId = subjectDelete.dataset.subjectDelete;
      state.subjects = state.subjects.filter(item => !(item.id === subjectId && item.studentId === state.currentUserId));
      state.notes = state.notes.filter(item => !(item.subjectId === subjectId && item.studentId === state.currentUserId));
      state.progress = state.progress.filter(item => !(item.subjectId === subjectId && item.studentId === state.currentUserId));
      saveState();
      renderAll();
      showToast('Subject removed.');
      return;
    }

    const reminderDelete = event.target.closest('[data-reminder-delete]');
    if (reminderDelete) {
      state.reminders = state.reminders.filter(item => item.id !== reminderDelete.dataset.reminderDelete || item.studentId !== state.currentUserId);
      saveState();
      renderDashboard();
      showToast('Reminder deleted.');
      return;
    }
  });

  els.subjectForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = els.subjectName.value.trim();
    const semester = Number(els.subjectSemester.value);

    if (!name) {
      showToast('Subject name is required.');
      return;
    }

    const exists = getCurrentUserSubjects().some(subject => subject.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      showToast('That subject already exists.');
      return;
    }

    state.subjects.push({
      id: generateId('subject'),
      studentId: state.currentUserId,
      name,
      semester
    });

    state.progress.push({
      id: generateId('progress'),
      studentId: state.currentUserId,
      subjectId: state.subjects[state.subjects.length - 1].id,
      value: 0
    });

    saveState();
    els.subjectForm.reset();
    renderAll();
    showToast('Subject added successfully.');
  });

  els.noteForm.addEventListener('submit', event => {
    event.preventDefault();
    const title = els.noteTitle.value.trim();
    const subjectId = els.noteSubject.value;
    const semester = Number(els.noteSemester.value);
    const topic = els.noteTopic.value.trim();
    const content = els.noteContent.value.trim();
    const favorite = els.noteFavorite.checked;

    if (!title || !subjectId || !topic || !content) {
      showToast('Please complete all note fields.');
      return;
    }

    const notePayload = {
      id: els.noteId.value || generateId('note'),
      studentId: state.currentUserId,
      title,
      subjectId,
      semester,
      topic,
      content,
      favorite,
      createdAt: els.noteId.value ? getCurrentUserNotes().find(item => item.id === els.noteId.value)?.createdAt || new Date().toISOString() : new Date().toISOString()
    };

    const existingIndex = state.notes.findIndex(item => item.id === notePayload.id && item.studentId === state.currentUserId);
    if (existingIndex >= 0) {
      state.notes[existingIndex] = notePayload;
      showToast('Note updated successfully.');
    } else {
      state.notes.push(notePayload);
      showToast('Note saved successfully.');
    }

    saveState();
    resetNoteForm();
    renderAll();
  });

  els.resetNoteForm.addEventListener('click', resetNoteForm);

  els.flashcardForm.addEventListener('submit', event => {
    event.preventDefault();
    const front = els.flashcardFront.value.trim();
    const back = els.flashcardBack.value.trim();
    if (!front || !back) {
      showToast('Flashcard fields cannot be empty.');
      return;
    }

    state.flashcards.push({
      id: generateId('card'),
      studentId: state.currentUserId,
      front,
      back
    });

    saveState();
    els.flashcardForm.reset();
    renderFlashcards();
    showToast('Flashcard added.');
  });

  els.taskForm.addEventListener('submit', event => {
    event.preventDefault();
    const text = els.taskText.value.trim();
    if (!text) {
      showToast('Task cannot be empty.');
      return;
    }

    state.tasks.push({
      id: generateId('task'),
      studentId: state.currentUserId,
      text,
      done: false
    });

    saveState();
    els.taskForm.reset();
    renderTasks();
    showToast('Task added.');
  });

  els.reminderForm.addEventListener('submit', event => {
    event.preventDefault();
    const text = els.reminderText.value.trim();
    const date = els.reminderDate.value;
    if (!text || !date) {
      showToast('Please fill in reminder details.');
      return;
    }

    state.reminders.push({
      id: generateId('reminder'),
      studentId: state.currentUserId,
      text,
      date: new Date(date).toISOString()
    });

    saveState();
    els.reminderForm.reset();
    renderDashboard();
    showToast('Reminder saved.');
  });

  document.body.addEventListener('input', event => {
    const search = event.target.closest('#notesSearch');
    if (search) {
      renderNotes();
    }

    const sort = event.target.closest('#notesSort');
    if (sort) {
      renderNotes();
    }

    const subjectFilter = event.target.closest('#notesSubjectFilter');
    if (subjectFilter) {
      renderNotes();
    }

    const semesterFilter = event.target.closest('#notesSemesterFilter');
    if (semesterFilter) {
      renderNotes();
    }
  });

  document.body.addEventListener('change', event => {
    const notesSearch = event.target.closest('#notesSearch');
    if (notesSearch) renderNotes();

    const notesSubjectFilter = event.target.closest('#notesSubjectFilter');
    if (notesSubjectFilter) renderNotes();

    const notesSemesterFilter = event.target.closest('#notesSemesterFilter');
    if (notesSemesterFilter) renderNotes();

    const notesSort = event.target.closest('#notesSort');
    if (notesSort) renderNotes();

    const progressSlider = event.target.closest('[data-progress-update]');
    if (progressSlider) {
      const subjectId = progressSlider.dataset.progressUpdate;
      const progressEntry = getCurrentUserProgress().find(item => item.subjectId === subjectId);
      if (progressEntry) {
        progressEntry.value = Number(progressSlider.value);
        saveState();
        renderProgress();
      }
    }
  });
}

attachAuthListeners();
attachAppListeners();

if (state.currentUserId) {
  showApp();
} else {
  showAuth();
}

setTheme(state.settings.theme || 'light');
