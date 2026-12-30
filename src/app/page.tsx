"use client";

import { FormEvent, useEffect, useState } from "react";
import { BookOpen, Users, CalendarDays, ChartNoAxesCombined, LogOut, Plus } from "lucide-react";

type Learner = { id: string; name: string; email: string; grade?: string | null; groups: string[] };

export default function Page() {
  const [me, setMe] = useState<any>(null);
  const [dashboard, setDashboard] = useState<any>(null);
  const [learners, setLearners] = useState<Learner[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("Обзор");
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [grade, setGrade] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const response = await fetch("/api/me", { cache: "no-store" });
    if (!response.ok) return;
    const account = await response.json();
    if (!account.id) return;
    setMe(account);
    const [dashboardResponse, learnersResponse] = await Promise.all([
      fetch("/api/dashboard", { cache: "no-store" }),
      fetch("/api/learners", { cache: "no-store" })
    ]);
    if (dashboardResponse.ok) setDashboard(await dashboardResponse.json());
    if (learnersResponse.ok) setLearners(await learnersResponse.json());
  }

  useEffect(() => { void load(); }, []);

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Не удалось войти"); return; }
    await load();
  }

  async function addLearner(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/learners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: newEmail, password: newPassword, grade })
      });
      const result = await response.json();
      if (!response.ok) { setError(result.error || "Не удалось создать ученика"); return; }
      setShowModal(false);
      setName(""); setNewEmail(""); setNewPassword(""); setGrade("");
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setMe(null); setDashboard(null); setLearners([]);
    setPassword("");
  }

  if (!me) return (
    <main className="auth">
      <div className="brand">◉ <b>ORDA</b><small>EDUCATION PLATFORM</small></div>
      <form className="authbox" onSubmit={login}>
        <small>ЕДИНАЯ ОБРАЗОВАТЕЛЬНАЯ СРЕДА</small>
        <h1>Добро пожаловать<br />в ORDA.</h1>
        <p>Войдите в свой личный кабинет.</p>
        <label>Email<input type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Пароль<input type="password" required minLength={8} autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} /></label>
        {error && <p className="error">{error}</p>}
        <button className="primary">Войти в систему</button>
      </form>
      <footer>© ORDA · Education ecosystem</footer>
    </main>
  );

  const roles: string[] = dashboard?.roles || me.workspaces?.[0]?.roles || [];
  const isAdmin = Boolean(dashboard?.admin);
  const navigation = [
    ["Обзор", ChartNoAxesCombined],
    ["Обучение", BookOpen],
    ["Расписание", CalendarDays],
    ["Пользователи", Users],
    ["Задания", BookOpen]
  ] as const;

  return (
    <div className="shell">
      <aside>
        <div className="brand">◉ <b>ORDA</b><small>PLATFORM</small></div>
        <div className="org">{me.workspaces?.[0]?.name || "ORDA"}</div>
        {navigation.map(([label, Icon]) => (
          <button className={tab === label ? "nav active" : "nav"} onClick={() => setTab(label)} key={label}>
            <Icon size={17} />{label}
          </button>
        ))}
        <button className="logout" onClick={logout}><LogOut size={16} />Выйти</button>
      </aside>

      <main>
        <header><span>ORDA / {tab}</span><span>{me.name} · {roles.join(", ")}</span></header>
        <section className="content">
          <div className="heading">
            <div>
              <small>ПАНЕЛЬ УПРАВЛЕНИЯ</small>
              <h1>{tab === "Обзор" ? "Добро пожаловать, " + me.name : tab}</h1>
              <p>{me.workspaces?.[0]?.name} · единая образовательная среда</p>
            </div>
            {tab === "Пользователи" && isAdmin && <button className="primary" onClick={() => setShowModal(true)}><Plus size={16} /> Добавить ученика</button>}
          </div>

          {error && <p className="error">{error}</p>}

          {tab === "Обзор" && <>
            <div className="stats">
              {[
                ["Ученики", dashboard?.stats?.learners ?? learners.length, Users],
                ["Преподаватели", dashboard?.stats?.teachers ?? 0, Users],
                ["Курсы", dashboard?.stats?.courses ?? 0, BookOpen],
                ["Группы", dashboard?.stats?.groups ?? 0, CalendarDays]
              ].map(([label, value, Icon]: any) => <article key={label}><Icon /><small>{label}</small><strong>{value}</strong></article>)}
            </div>
            <div className="grid">
              <article><h2>Учебные курсы</h2>{dashboard?.courses?.length ? dashboard.courses.map((course: any) => <p className="line" key={course.id}><b>{course.title}</b><small>{course.subject}</small></p>) : <p className="muted">Курсы пока не добавлены.</p>}</article>
              <article><h2>Учебные группы</h2>{dashboard?.groups?.length ? dashboard.groups.map((group: any) => <p className="line" key={group.id}><b>{group.name}</b><small>{group._count.enrollments} учеников</small></p>) : <p className="muted">Группы пока не созданы.</p>}</article>
            </div>
          </>}

          {tab === "Обучение" && <article><h2>Каталог курсов</h2>{dashboard?.courses?.length ? dashboard.courses.map((course: any) => <p className="line" key={course.id}><b>{course.title}</b><small>{course.subject} · {course.modules?.length || 0} модулей</small></p>) : <p className="muted">Курсы пока не добавлены.</p>}</article>}

          {tab === "Расписание" && <article><h2>Ближайшие занятия</h2>{dashboard?.events?.length ? dashboard.events.map((event: any) => <p className="line" key={event.id}><b>{event.title}</b><small>{new Date(event.startsAt).toLocaleString("ru-RU")} · {event.group.name}</small></p>) : <p className="muted">Расписание пока пустое.</p>}</article>}

          {tab === "Задания" && <article><h2>Учебные задания</h2>{dashboard?.assignments?.length ? dashboard.assignments.map((assignment: any) => <p className="line" key={assignment.id}><b>{assignment.title}</b><small>{assignment.course.title} · отправок: {assignment._count.submissions}</small></p>) : <p className="muted">Заданий пока нет.</p>}</article>}

          {tab === "Пользователи" && <article>
            <h2>Ученики · {learners.length}</h2>
            {learners.length ? <div className="table-wrap"><table><thead><tr><th>Ученик</th><th>Email</th><th>Класс</th><th>Группы</th></tr></thead><tbody>
              {learners.map(learner => <tr key={learner.id}><td>{learner.name}</td><td>{learner.email}</td><td>{learner.grade || "—"}</td><td>{learner.groups.length ? learner.groups.join(", ") : "Не зачислен"}</td></tr>)}
            </tbody></table></div> : <p className="muted">Ученики ещё не добавлены.</p>}
          </article>}
        </section>
      </main>

      {showModal && <div className="overlay"><form className="modal" onSubmit={addLearner}>
        <button type="button" className="x" onClick={() => setShowModal(false)}>×</button>
        <small>НОВЫЙ ПРОФИЛЬ</small><h2>Добавить ученика</h2>
        <label>Имя<input required minLength={2} value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email<input required type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} /></label>
        <label>Временный пароль<input required minLength={8} type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} /></label>
        <label>Класс<input value={grade} onChange={e => setGrade(e.target.value)} /></label>
        <button className="primary" disabled={saving}>{saving ? "Создание..." : "Создать ученика"}</button>
      </form></div>}
    </div>
  );
}