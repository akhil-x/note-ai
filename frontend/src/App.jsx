import { useEffect, useMemo, useRef, useState } from "react";
import {
  Routes, Route, Navigate, NavLink, useNavigate,
  useParams
} from "react-router-dom";
import {
  Brain, LayoutDashboard, FileText, LogOut, Upload,
  Search, Plus, Trash2, BookOpen, Sparkles, KeyRound,
  Lightbulb, ClipboardList, MessageSquare, Menu, X,
  LoaderCircle, ChevronRight, ArrowLeft, Send,
  File, CheckCircle2, AlertCircle, Clock3, GraduationCap,
  BarChart3, Users, Award, RefreshCw
} from "lucide-react";
import { useAuth } from "./context/AuthContext";
import { api, getErrorMessage, unwrap } from "./services/api";

const cn = (...values) => values.filter(Boolean).join(" ");

const getHomePath = (role) =>
  role === "admin" ? "/admin/users" : "/dashboard";

function Button({
  children, variant = "primary", className = "", disabled, ...props
}) {
  const styles = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-500",
    secondary: "border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800",
    danger: "bg-red-500/10 text-red-400 hover:bg-red-500/20",
    ghost: "text-slate-400 hover:bg-slate-800 hover:text-white"
  };

  return (
    <button
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Panel({ children, className = "" }) {
  return (
    <section className={cn(
      "rounded-2xl border border-slate-800 bg-slate-900/70",
      className
    )}>
      {children}
    </section>
  );
}

function Spinner({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-sm text-slate-400">
      <LoaderCircle className="animate-spin" size={19} />
      {label}
    </div>
  );
}

function ErrorMessage({ children }) {
  if (!children) return null;

  return (
    <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
      <AlertCircle size={17} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const currentUser = isRegister
        ? await register({ name, email, password })
        : await login({ email, password });

      navigate(getHomePath(currentUser?.role), { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d19] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-950">
            <Brain size={29} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Note AI</h1>
          <p className="mt-2 text-sm text-slate-400">
            AI-Powered Smart Learning and Automated Assessment
          </p>
        </div>

        <Panel className="p-7">
          <h2 className="text-xl font-semibold text-white">
            {isRegister ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {isRegister ? "Get started with Note AI." : "Sign in to continue learning."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {isRegister && (
              <label className="block text-sm text-slate-300">
                Full name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white"
                  placeholder="Your name"
                />
              </label>
            )}

            <label className="block text-sm text-slate-300">
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white"
                placeholder="you@example.com"
              />
            </label>

            <label className="block text-sm text-slate-300">
              Password
              <input
                required
                type="password"
                minLength={isRegister ? 8 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white"
                placeholder="Enter your password"
              />
            </label>

            <ErrorMessage>{error}</ErrorMessage>

            <Button disabled={busy} className="w-full py-3">
              {busy && <LoaderCircle size={17} className="animate-spin" />}
              {isRegister ? "Create account" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <NavLink
              className="font-semibold text-indigo-400 hover:text-indigo-300"
              to={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Sign in" : "Register"}
            </NavLink>
          </p>
        </Panel>
      </div>
    </main>
  );
}

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) return <Spinner label="Restoring your session..." />;
  if (!user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={getHomePath(user.role)} replace />;
  }

  return children;
}

function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  const links = user?.role === "admin"
    ? [
        { to: "/admin/users", label: "User management", icon: Users }
      ]
    : [
        { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/documents", label: "My documents", icon: FileText },
        { to: "/assessments", label: "Assessments", icon: ClipboardList },
        ...(user?.role === "teacher"
          ? [{ to: "/reports", label: "Performance", icon: BarChart3 }]
          : user?.role === "student"
            ? [{ to: "/reports", label: "My Results", icon: GraduationCap }]
            : [])
      ];

  const workspaceLabel = user?.role === "admin"
    ? "Administration"
    : "Workspace";

  return (
    <div className="min-h-screen bg-[#080d19] text-slate-200">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/70 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-[#0b1220] transition-transform lg:translate-x-0",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
          <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-600">
            <Brain size={23} />
          </div>
          <div>
            <div className="font-bold text-white">Note AI</div>
            <div className="text-xs text-slate-500">Smart Learning</div>
          </div>
          <button
            aria-label="Close navigation"
            className="ml-auto text-slate-400 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            {workspaceLabel}
          </p>

          <nav className="space-y-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-indigo-500/15 text-indigo-300"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon size={19} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-800 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-900 p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-semibold text-indigo-300">
              {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || "User"}
              </p>
              <p className="truncate text-xs text-slate-500">{user?.email}</p>
              <p className="mt-1 text-[10px] capitalize text-indigo-300">
                {user?.role}
              </p>
            </div>
          </div>

          <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
            <LogOut size={17} /> Sign out
          </Button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-800 bg-[#080d19]/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation"
              className="text-slate-400 lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
            <span className="text-sm text-slate-400">
              {user?.role === "admin" ? "Administration workspace" : "Learning workspace"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <span className="size-2 rounded-full bg-emerald-400" />
            Note AI
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-400">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
          {title}
        </h1>
        {description && <p className="mt-2 text-sm text-slate-400">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function DocumentUpload({ onUploaded }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file) {
    if (!file) return;

    const allowed = /\.(pdf|docx|txt)$/i.test(file.name);

    if (!allowed) {
      setError("Only PDF, DOCX and TXT files are supported.");
      return;
    }

    setError("");
    setBusy(true);

    try {
      await api.upload(file);
      await onUploaded();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt,application/pdf"
        className="hidden"
        onChange={(e) => upload(e.target.files?.[0])}
      />
      <Button disabled={busy} onClick={() => inputRef.current?.click()}>
        {busy ? <LoaderCircle size={17} className="animate-spin" /> : <Upload size={17} />}
        {busy ? "Uploading..." : "Upload document"}
      </Button>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  );
}

function getDocumentArray(result) {
  const data = unwrap(result);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.documents)) return data.documents;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

function getDocId(document) {
  return document._id || document.id;
}

function getDocName(document) {
  return document.fileName || document.originalName || document.name || "Untitled document";
}

function DocumentList({ documents, onDelete }) {
  if (!documents.length) {
    return (
      <div className="py-12 text-center">
        <FileText className="mx-auto mb-3 text-slate-600" size={34} />
        <p className="font-medium text-slate-300">No documents yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Upload a document to start learning.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-800">
      {documents.map((document) => {
        const id = getDocId(document);
        const filename = getDocName(document);
        const extension = filename.split(".").pop()?.toUpperCase();

        return (
          <div key={id} className="flex items-center gap-3 px-5 py-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
              <File size={19} />
            </div>
            <div className="min-w-0 flex-1">
              <NavLink
                to={`/documents/${id}`}
                className="block truncate text-sm font-semibold text-slate-200 hover:text-indigo-300"
              >
                {filename}
              </NavLink>
              <p className="mt-1 text-xs text-slate-500">
                {extension} · {document.fileSize
                  ? `${(document.fileSize / 1024).toFixed(1)} KB`
                  : "Document"}
              </p>
            </div>
            <NavLink
              to={`/documents/${id}`}
              className="hidden items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 sm:flex"
            >
              Open <ChevronRight size={15} />
            </NavLink>
            <button
              title="Delete document"
              onClick={() => onDelete(id, filename)}
              className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 size={17} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function useDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");

    try {
      setDocuments(getDocumentArray(await api.documents()));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id, name) {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;

    try {
      await api.deleteDocument(id);
      setDocuments((current) => current.filter((doc) => getDocId(doc) !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return { documents, loading, error, load, remove };
}

function Dashboard() {
  const { user } = useAuth();
  const { documents, loading, error, load, remove } = useDocuments();

  return (
    <>
      <PageHeading
        eyebrow="Overview"
        title={`Welcome${user?.name ? `, ${user.name.split(" ")[0]}` : ""}`}
        description="Your personal AI-powered learning workspace."
        action={<DocumentUpload onUploaded={load} />}
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <Panel className="flex items-center gap-4 p-5">
          <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
            <FileText size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Your documents</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {loading ? "—" : documents.length}
            </p>
          </div>
        </Panel>

        <Panel className="flex items-center gap-4 p-5">
          <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300">
            <GraduationCap size={23} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Learning workspace</p>
            <p className="mt-1 text-lg font-bold text-white">Ready to learn</p>
          </div>
        </Panel>
      </div>

      <Panel className="mb-7 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-indigo-950/80 to-slate-900 p-6 md:p-8">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-indigo-300">
              <Sparkles size={17} /> AI learning assistant
            </div>
            <h2 className="text-xl font-bold text-white md:text-2xl">
              Turn your documents into learning materials.
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Generate summaries, discover key concepts, practise questions
              and ask questions grounded in your documents.
            </p>
          </div>
          <BookOpen size={54} className="text-indigo-400/70" />
        </div>
      </Panel>

      <PageHeading
        title="Recent documents"
        description="Open a document to access its learning tools."
        action={
          <NavLink to="/documents" className="text-sm font-semibold text-indigo-400">
            View all documents →
          </NavLink>
        }
      />

      <Panel>
        {loading ? (
          <Spinner label="Loading documents..." />
        ) : (
          <>
            <ErrorMessage>{error}</ErrorMessage>
            <DocumentList documents={documents.slice(0, 5)} onDelete={remove} />
          </>
        )}
      </Panel>
    </>
  );
}

function DocumentsPage() {
  const { documents, loading, error, load, remove } = useDocuments();
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => documents.filter((doc) =>
      getDocName(doc).toLowerCase().includes(search.toLowerCase())
    ),
    [documents, search]
  );

  return (
    <>
      <PageHeading
        eyebrow="Library"
        title="My documents"
        description="Manage your uploaded learning materials."
        action={<DocumentUpload onUploaded={load} />}
      />

      <Panel className="overflow-hidden">
        <div className="border-b border-slate-800 p-4">
          <div className="relative max-w-sm">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2.5 pl-10 pr-4 text-sm text-white"
            />
          </div>
        </div>

        {loading ? <Spinner /> : (
          <>
            <ErrorMessage>{error}</ErrorMessage>
            <DocumentList documents={filtered} onDelete={remove} />
          </>
        )}
      </Panel>
    </>
  );
}

function OutputContent({ value }) {
  // Unwrap the backend's saved-material response structure.
  let content = value;

  if (content?.material?.content !== undefined) {
    content = content.material.content;
  } else if (
    content?.data?.material?.content !== undefined
  ) {
    content = content.data.material.content;
  } else if (content?.content !== undefined) {
    content = content.content;
  }

  // Render primitive values safely.
  if (content == null) {
    return (
      <p className="text-sm text-slate-500">
        No content returned.
      </p>
    );
  }

  if (typeof content === "string" || typeof content === "number") {
    return (
      <div className="prose-content text-sm text-slate-300">
        {String(content)}
      </div>
    );
  }

  // Render arrays, including arrays of objects.
  if (Array.isArray(content)) {
    if (content.length === 0) {
      return (
        <p className="text-sm text-slate-500">
          No items were generated.
        </p>
      );
    }

    return (
      <div className="space-y-3">
        {content.map((item, index) => (
          <div
            key={item?.id || item?._id || index}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300"
          >
            {typeof item === "string" || typeof item === "number" ? (
              <p>{String(item)}</p>
            ) : (
              <ReadableObject value={item} />
            )}
          </div>
        ))}
      </div>
    );
  }

  // Handle nested objects such as { keywords: [...] }.
  if (typeof content === "object") {
    const entries = Object.entries(content).filter(
      ([key, item]) =>
        item !== undefined &&
        item !== null &&
        !["id", "_id", "documentId", "createdAt", "generationStatus", "modelMetadata"].includes(key)
    );

    if (entries.length === 0) {
      return (
        <p className="text-sm text-slate-500">
          No content available.
        </p>
      );
    }

    return (
      <div className="space-y-5">
        {entries.map(([key, item]) => (
          <section key={key}>
            <h3 className="mb-3 text-sm font-semibold capitalize text-indigo-300">
              {key.replace(/([A-Z])/g, " $1").replace(/_/g, " ")}
            </h3>
            {Array.isArray(item) ? (
              <div className="space-y-2">
                {item.map((entry, index) => (
                  <div
                    key={entry?.id || entry?._id || index}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300"
                  >
                    {typeof entry === "object" && entry !== null
                      ? <ReadableObject value={entry} />
                      : String(entry)}
                  </div>
                ))}
              </div>
            ) : typeof item === "object" ? (
              <ReadableObject value={item} />
            ) : (
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                {String(item)}
              </p>
            )}
          </section>
        ))}
      </div>
    );
  }

  return null;
}

function ReadableObject({ value }) {
  if (value == null) return null;

  if (typeof value !== "object") {
    return <span>{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    return (
      <ul className="list-inside list-disc space-y-2">
        {value.map((item, index) => (
          <li key={index}>
            {typeof item === "object" && item !== null
              ? <ReadableObject value={item} />
              : String(item)}
          </li>
        ))}
      </ul>
    );
  }

  const preferredKeys = [
    "keyword",
    "concept",
    "name",
    "term",
    "question",
    "answer",
    "description",
    "text",
    "content",
    "definition"
  ];

  const keys = Object.keys(value);
  const orderedKeys = [
    ...preferredKeys.filter((key) => keys.includes(key)),
    ...keys.filter((key) => !preferredKeys.includes(key))
  ];

  return (
    <div className="space-y-2">
      {orderedKeys.map((key) => {
        const item = value[key];

        if (item == null) return null;

        return (
          <div key={key}>
            {typeof item === "object" ? (
              <div className="pl-2">
                <ReadableObject value={item} />
              </div>
            ) : (
              <p className="leading-6">
                {typeof item === "string" ? (
                  item
                ) : (
                  <span className="capitalize text-slate-400">
                    {key.replace(/([A-Z])/g, " $1")}: 
                  </span>
                )}
                {typeof item === "number" && ` ${item}`}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
function PracticeQuestions({ value }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [revealed, setRevealed] = useState({});

  let questions = value;

for (let depth = 0; depth < 8; depth++) {
  if (Array.isArray(questions)) break;
  if (!questions || typeof questions !== "object") break;

  if (Array.isArray(questions.questions)) {
    questions = questions.questions;
    break;
  }

  if (questions.material?.content !== undefined) {
    questions = questions.material.content;
    continue;
  }

  if (questions.data?.material?.content !== undefined) {
    questions = questions.data.material.content;
    continue;
  }

  if (questions.content !== undefined) {
    questions = questions.content;
    continue;
  }

  if (questions.data !== undefined) {
    questions = questions.data;
    continue;
  }

  break;
}
if (!Array.isArray(questions) || questions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-6 text-center">
        <p className="font-medium text-slate-300">
          No practice questions were generated.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Try again or upload a document with more explanatory content.
        </p>
      </div>
    );
  }

  const normalize = (text) =>
    String(text || "")
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:]+$/g, "");

  const completedCount = questions.filter(
    (_, index) => checked[index] || revealed[index]
  ).length;

  const correctCount = questions.filter(
    (item, index) =>
      checked[index] &&
      normalize(answers[index]) === normalize(item.answer)
  ).length;

  function checkAnswer(index) {
    if (!String(answers[index] || "").trim()) return;

    setChecked((previous) => ({
      ...previous,
      [index]: true
    }));
  }

  function revealAnswer(index) {
    setRevealed((previous) => ({
      ...previous,
      [index]: true
    }));
  }

  return (
    <div className="space-y-5">

      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">
              Practice session
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Complete the sentences using your document.
            </p>
          </div>

          <div className="text-right">
            <p className="text-xl font-bold text-indigo-300">
              {completedCount}/{questions.length}
            </p>
            <p className="text-xs text-slate-500">Completed</p>
          </div>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all"
            style={{
              width: `${(completedCount / questions.length) * 100}%`
            }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-500">
          <span>{questions.length} questions</span>
          <span>{correctCount} correct</span>
        </div>
      </div>

      {questions.map((item, index) => {
        const isChecked = Boolean(checked[index]);
        const isRevealed = Boolean(revealed[index]);

        const isCorrect =
          isChecked &&
          normalize(answers[index]) === normalize(item.answer);

        return (
          <div
            key={item.id || item._id || index}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="rounded-lg bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300">
                Question {index + 1}
              </span>

              {isChecked && (
                <span
                  className={`text-xs font-semibold ${
                    isCorrect ? "text-emerald-400" : "text-amber-400"
                  }`}
                >
                  {isCorrect ? "✓ Correct" : "✕ Not quite"}
                </span>
              )}

              {!isChecked && isRevealed && (
                <span className="text-xs font-semibold text-slate-400">
                  Answer revealed
                </span>
              )}
            </div>

            <p className="text-sm leading-8 text-slate-200">
              {item.question}
            </p>

            <div className="mt-5 space-y-3">
              <label className="block text-xs font-medium text-slate-400">
                Your answer
              </label>

              <input
                type="text"
                value={answers[index] || ""}
                disabled={isChecked || isRevealed}
                onChange={(event) =>
                  setAnswers((previous) => ({
                    ...previous,
                    [index]: event.target.value
                  }))
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !isChecked &&
                    !isRevealed
                  ) {
                    checkAnswer(index);
                  }
                }}
                placeholder="Type your answer here..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 disabled:opacity-70"
              />

              {isChecked && !isCorrect && (
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                  <p className="text-xs font-semibold text-amber-300">
                    Correct answer
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {item.answer}
                  </p>
                </div>
              )}

              {isRevealed && (
                <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3">
                  <p className="text-xs font-semibold text-indigo-300">
                    Answer
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {item.answer}
                  </p>
                </div>
              )}

              {!isChecked && !isRevealed && (
                <div className="flex flex-wrap gap-2">
                  <Button
                    disabled={!String(answers[index] || "").trim()}
                    onClick={() => checkAnswer(index)}
                  >
                    <CheckCircle2 size={16} />
                    Check answer
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() => revealAnswer(index)}
                  >
                    Show answer
                  </Button>
                </div>
              )}
            </div>

            {(isChecked || isRevealed) && item.sourceSentence && (
              <details className="mt-4 border-t border-slate-800 pt-3">
                <summary className="cursor-pointer text-xs font-medium text-slate-400 hover:text-white">
                  View source sentence
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.sourceSentence}
                </p>
              </details>
            )}
          </div>
        );
      })}

      {completedCount === questions.length && (
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 text-center">
          <CheckCircle2 className="mx-auto mb-2 text-emerald-400" size={28} />
          <p className="font-semibold text-emerald-300">
            Practice session completed
          </p>
          <p className="mt-1 text-sm text-slate-400">
            You answered {correctCount} out of {questions.length} questions correctly.
          </p>
        </div>
      )}
    </div>
  );
}

const toolDefinitions = [
  { id: "summary", label: "Summary", icon: BookOpen, description: "Understand the main ideas in your document." },
  { id: "keywords", label: "Keywords", icon: KeyRound, description: "Identify important terms and concepts." },
  { id: "concepts", label: "Concepts", icon: Lightbulb, description: "Explore the key concepts in the document." },
  { id: "questions", label: "Practice questions", icon: ClipboardList, description: "Test your understanding with practice questions." },
  { id: "ask", label: "Ask AI", icon: MessageSquare, description: "Ask questions using information from this document." }
];

function DocumentWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [document, setDocument] = useState(null);
  const [activeTool, setActiveTool] = useState("summary");
  const [output, setOutput] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState([]);
  const [questionSets, setQuestionSets] = useState([]);
  const [selectedQuestionSetId, setSelectedQuestionSetId] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadWorkspace() {
      const [documentResult, materialsResult] = await Promise.allSettled([
        api.document(id),
        api.materials(id),
      ]);

      if (!mounted) return;

      if (documentResult.status === "fulfilled") {
        const documentData = unwrap(documentResult.value);
        setDocument(documentData?.document || documentData);
      } else {
        setError(getErrorMessage(documentResult.reason));
      }

      if (materialsResult.status === "fulfilled") {
        const materialsData = unwrap(materialsResult.value);
        const items = Array.isArray(materialsData?.items)
          ? materialsData.items
          : Array.isArray(materialsData?.data?.items)
            ? materialsData.data.items
            : [];

        const savedSets = items
          .filter((item) =>
            item.materialType === "practice_questions" &&
            item.generationStatus === "completed" &&
            Array.isArray(item.content?.questions)
          )
          .sort(
            (a, b) =>
              new Date(b.createdAt || 0).getTime() -
              new Date(a.createdAt || 0).getTime()
          );

        setQuestionSets(savedSets);

        if (savedSets.length > 0) {
          const latest = savedSets[0];
          setSelectedQuestionSetId(String(latest._id || latest.id));
        }
      } else {
        setError(getErrorMessage(materialsResult.reason));
      }
    }

    loadWorkspace();

    return () => { mounted = false; };
  }, [id]);

  async function runTool(tool) {
    setActiveTool(tool);
    setError("");
    setOutput(null);
    setBusy(true);

    try {
      let result;

      if (tool === "summary") result = await api.summary(id);
      else if (tool === "keywords" || tool === "concepts") {
        result = await api.keywords(id);
      } else if (tool === "questions") {
        result = await api.questions(id);
      } else {
        setBusy(false);
        return;
      }

      const generated = unwrap(result);

      if (tool === "questions") {
        const material = generated?.material || generated?.data?.material;
        const newSet = material
          ? {
              ...material,
              id: material.id || material._id,
              generationStatus: material.generationStatus || "completed",
            }
          : null;

        if (newSet && Array.isArray(newSet.content?.questions)) {
          const newId = String(newSet.id || newSet._id);

          setQuestionSets((current) => [
            newSet,
            ...current.filter(
              (item) => String(item._id || item.id) !== newId
            ),
          ]);

          setSelectedQuestionSetId(newId);
          setOutput(newSet.content);
        } else {
          setOutput(generated);
        }
      } else {
        setOutput(generated);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  function openSavedQuestionSet(setId) {
    const savedSet = questionSets.find(
      (item) => String(item._id || item.id) === String(setId)
    );

    if (!savedSet) return;

    setSelectedQuestionSetId(String(savedSet._id || savedSet.id));
    setOutput(savedSet.content);
    setError("");
  }

  async function askQuestion(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text || busy) return;

    setError("");
    setBusy(true);

    try {
      const result = unwrap(await api.ask(id, text));
      setHistory((items) => [...items, { question: text, result }]);
      setQuestion("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const filename = document ? getDocName(document) : "Document";

  return (
    <>
      <button
        onClick={() => navigate("/documents")}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
      >
        <ArrowLeft size={16} /> Back to documents
      </button>

      <PageHeading
        eyebrow="Learning workspace"
        title={filename}
        description="Select a learning tool to work with this document."
      />

      <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <Panel className="h-fit p-3">
          <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Learning tools
          </p>
          <div className="space-y-1">
            {toolDefinitions.map(({ id: tool, label, icon: Icon }) => (
              <button
                key={tool}
                onClick={() => {
                  setActiveTool(tool);
                  setError("");

                  if (tool === "questions" && questionSets.length > 0) {
                    const latest = questionSets[0];
                    setSelectedQuestionSetId(
                      String(latest._id || latest.id)
                    );
                    setOutput(latest.content);
                  } else {
                    setOutput(null);
                  }
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition",
                  activeTool === tool
                    ? "bg-indigo-500/15 text-indigo-300"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
        </Panel>

        <Panel className="min-h-[460px] overflow-hidden">
          <div className="border-b border-slate-800 p-5 md:p-6">
            <div className="flex items-center gap-3">
              {(() => {
                const selected = toolDefinitions.find((tool) => tool.id === activeTool);
                const Icon = selected.icon;
                return (
                  <>
                    <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">{selected.label}</h2>
                      <p className="mt-1 text-xs text-slate-500">{selected.description}</p>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          <div className="p-5 md:p-6">
            <ErrorMessage>{error}</ErrorMessage>

            {activeTool === "ask" ? (
              <div className="space-y-5">
                <div className="space-y-4">
                  {history.length === 0 && (
                    <div className="py-10 text-center">
                      <MessageSquare className="mx-auto mb-3 text-slate-600" size={32} />
                      <p className="font-medium text-slate-300">Ask your document a question</p>
                      <p className="mt-2 text-sm text-slate-500">
                        Answers are based on the content of this document.
                      </p>
                    </div>
                  )}

                  {history.map((item, index) => {
                    const result =
                      item.result?.material?.content ||
                      item.result?.content ||
                      item.result;

                    const sources =
                      item.result?.material?.sourceReferences ||
                      item.result?.sourceReferences ||
                      result?.sources ||
                      [];

                    return (
                      <div key={index} className="space-y-3">
                        <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-sm bg-indigo-600/20 p-4 text-sm text-indigo-100">
                          {item.question}
                        </div>
                        <div className="max-w-[95%] rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-950 p-4">
                          <div className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                            {result?.answer || result?.response || "No answer returned."}
                          </div>

                          {result?.answerable === false && (
                            <p className="mt-3 text-xs text-amber-400">
                              The document does not contain enough information to answer this question.
                            </p>
                          )}

                          {Array.isArray(sources) && sources.length > 0 && (
                            <div className="mt-4 border-t border-slate-800 pt-3">
                              <p className="mb-2 text-xs font-semibold text-slate-400">Sources</p>
                              {sources.map((source, sourceIndex) => (
                                <div key={source.id || source._id || sourceIndex} className="mb-2 rounded-lg bg-slate-900 p-3 text-xs text-slate-400">
                                  {source.text || source.content || source.passage || JSON.stringify(source)}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={askQuestion} className="flex gap-2 border-t border-slate-800 pt-4">
                  <input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask a question about this document..."
                    className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white"
                  />
                  <Button disabled={busy || !question.trim()}>
                    {busy ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
                    <span className="hidden sm:inline">Ask</span>
                  </Button>
                </form>
              </div>
            ) : (
              <>
                {!output && !busy && (
                  <div className="py-12 text-center">
                    <Sparkles className="mx-auto mb-4 text-indigo-400" size={35} />
                    <p className="mb-2 font-medium text-slate-200">
                      Ready to generate {toolDefinitions.find((t) => t.id === activeTool).label.toLowerCase()}
                    </p>
                    <p className="mb-6 text-sm text-slate-500">
                      Note AI will process the uploaded document.
                    </p>
                    <Button onClick={() => runTool(activeTool)}>
                      <Sparkles size={16} /> Generate
                    </Button>
                  </div>
                )}

                {busy && <Spinner label="Generating learning material..." />}

                {activeTool === "questions" && questionSets.length > 0 && (
                  <div className="mb-5 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Saved practice sets
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {questionSets.length} saved {questionSets.length === 1 ? "set" : "sets"}
                        </p>
                      </div>
                      <span className="text-xs text-emerald-400">
                        Stored in MongoDB
                      </span>
                    </div>

                    <select
                      value={selectedQuestionSetId}
                      onChange={(event) => openSavedQuestionSet(event.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-slate-200 outline-none focus:border-indigo-500"
                    >
                      {questionSets.map((item, index) => {
                        const setId = String(item._id || item.id);
                        const date = item.createdAt
                          ? new Date(item.createdAt).toLocaleString()
                          : "Date unavailable";

                        return (
                          <option key={setId} value={setId}>
                            {`Set ${questionSets.length - index} ? ${date} ? ${item.content.questions.length} questions`}
                          </option>
                        );
                      })}
                    </select>

                    <p className="mt-2 text-xs text-slate-500">
                      Select a previous set to review its questions without generating them again.
                    </p>
                  </div>
                )}

                {output && !busy && (
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <CheckCircle2 className="mr-1 inline" size={14} />
                        Generated successfully
                      </p>
                      <Button variant="secondary" onClick={() => runTool(activeTool)}>
                        Regenerate
                      </Button>
                    </div>
                    {activeTool === "questions" ? (
                      <PracticeQuestions value={output.questions || output} />
                    ) : (
                      <OutputContent value={
                        activeTool === "concepts"
                          ? output.concepts || output.keywords || output
                          : activeTool === "keywords"
                            ? output.keywords || output
                            : output.summary || output
                      } />
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </Panel>
      </div>
    </>
  );
}


function AssessmentsPage() {
  const { user } = useAuth();
  return user?.role === "teacher" ? <TeacherAssessments /> : <StudentAssessments />;
}

function TeacherAssessments() {
  const [items, setItems] = useState([]); const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [title, setTitle] = useState(""); const [instructions, setInstructions] = useState("");
  const [question, setQuestion] = useState(""); const [reference, setReference] = useState("");
  const [rubric, setRubric] = useState(""); const [marks, setMarks] = useState("10");
  const [studentIds, setStudentIds] = useState([]); const [active, setActive] = useState(null);
  const [submissions, setSubmissions] = useState([]); const [busy, setBusy] = useState(false);
  const load = async () => { setLoading(true); try { const [r, sr]=await Promise.all([api.teacherAssessments(),api.assignableStudents()]); setItems(unwrap(r).assessments||[]); setStudents(unwrap(sr).students||[]); } catch(e){setError(getErrorMessage(e));} finally{setLoading(false);} };
  useEffect(()=>{load();},[]);
  const create = async (e) => { e.preventDefault(); setBusy(true); setError(""); try { await api.createAssessment({title,instructions,questions:[{prompt:question,maxMarks:Number(marks),referenceAnswer:reference,rubric}],studentIds}); setTitle("");setInstructions("");setQuestion("");setReference("");setRubric("");await load(); } catch(e){setError(getErrorMessage(e));} finally{setBusy(false);} };
  const open = async (a) => { setActive(a); setError(""); try { const r=unwrap(await api.assessmentSubmissions(a._id));setSubmissions(r.submissions||[]); } catch(e){setError(getErrorMessage(e));} };
  const publish = async a => { setBusy(true);try{await api.publishAssessment(a._id,a.assignedStudentIds||[]);await load();}catch(e){setError(getErrorMessage(e));}finally{setBusy(false);} };
  const evaluate = async s => { setBusy(true);try{await api.evaluateSubmission(s._id);await open(active);}catch(e){setError(getErrorMessage(e));}finally{setBusy(false);} };
  const finalize = async (s, form) => { const data=new FormData(form);setBusy(true);try{await api.finalizeSubmission(s._id,{finalMarks:Number(data.get("finalMarks")),teacherFeedback:data.get("teacherFeedback")});await open(active);}catch(e){setError(getErrorMessage(e));}finally{setBusy(false);} };
  const release = async s => {setBusy(true);try{await api.releaseSubmission(s._id);await open(active);}catch(e){setError(getErrorMessage(e));}finally{setBusy(false);} };
  return <div><PageHeading eyebrow="Assessment management" title="Assessments" description="Create assessments, review submissions and release teacher-final marks." />
    <ErrorMessage>{error}</ErrorMessage>
    <Panel className="mb-7 p-5"><h2 className="mb-4 text-lg font-semibold text-white">Create assessment</h2><form onSubmit={create} className="space-y-3">
      <input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Assessment title" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" />
      <textarea value={instructions} onChange={e=>setInstructions(e.target.value)} placeholder="Instructions" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" />
      <textarea required value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Question" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" />
      <div className="grid gap-3 md:grid-cols-2"><input required type="number" min="0.5" step="0.5" value={marks} onChange={e=>setMarks(e.target.value)} placeholder="Maximum marks" className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" /><textarea required value={reference} onChange={e=>setReference(e.target.value)} placeholder="Teacher reference answer (private)" className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" /></div>
      <textarea value={rubric} onChange={e=>setRubric(e.target.value)} placeholder="Rubric / marking guidance (optional)" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" />
      <div className="rounded-xl border border-slate-800 p-3"><p className="mb-2 text-sm font-semibold text-white">Assign to students</p>{students.length ? <div className="grid gap-2 sm:grid-cols-2">{students.map(st=><label key={st._id} className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" checked={studentIds.includes(st._id)} onChange={e=>setStudentIds(v=>e.target.checked?[...v,st._id]:v.filter(id=>id!==st._id))}/>{st.name} · {st.email}</label>)}</div> : <p className="text-xs text-slate-500">No active student accounts found.</p>}</div>
      <Button disabled={busy}>Save draft</Button><p className="text-xs text-slate-500">Current form supports one descriptive question per assessment. You can add more questions in a later iteration.</p>
    </form></Panel>
    {loading?<Spinner/>:<div className="space-y-3">{items.map(a=><Panel key={a._id} className="p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold text-white">{a.title}</h3><p className="text-xs text-slate-400">{a.questions.length} question(s) · {a.totalMarks} marks · {a.submissionCount} submissions · {a.status}</p></div><div className="flex gap-2"><Button variant="secondary" onClick={()=>open(a)}>Review submissions</Button>{a.status==="draft"&&<Button disabled={busy||!a.assignedStudentIds?.length} onClick={()=>publish(a)}>Publish</Button>}</div></div></Panel>)}</div>}
    {active&&<Panel className="mt-7 p-5"><div className="mb-4 flex justify-between"><h2 className="text-lg font-semibold text-white">Submissions: {active.title}</h2><Button variant="ghost" onClick={()=>setActive(null)}>Close</Button></div>{submissions.length===0?<p className="text-sm text-slate-400">No submissions yet.</p>:submissions.map(s=><div key={s._id} className="mb-4 rounded-xl border border-slate-800 p-4"><div className="flex flex-wrap justify-between gap-2"><div><b className="text-white">{s.student?.name}</b><p className="text-xs text-slate-400">{s.student?.email} · {s.status}</p></div><Button disabled={busy||s.status==="finalized"||s.status==="released"} onClick={()=>evaluate(s)}>Generate estimate</Button></div>{s.answers?.map((a,i)=><div className="mt-3" key={a.questionId}><p className="text-xs text-slate-500">Answer {i+1}</p><p className="whitespace-pre-wrap text-sm">{a.answer}</p></div>)}{s.evaluations?.map((v,i)=>{
  const criteria = v.criteria || v.rubricCriteria || [];
  const strengths = v.strengths || [];
  const missing = v.missingConcepts || v.missing_concepts || [];
  const inaccuracies = v.inaccuracies || [];
  const feedback = v.feedback || "";
  const provider = v.provider || "Google Gemini";
  const model = v.model || "";
  const method = v.method || "Rubric-based semantic evaluation";

  return (
    <section key={v.questionId || i} className="mt-4 space-y-4 rounded-xl border border-indigo-500/20 bg-slate-950/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">AI evaluation — Question {i+1}</p>
          <p className="mt-1 text-xs text-slate-500">{provider}{model ? ` · ${model}` : ""} · {method}</p>
        </div>
        <div className="rounded-xl bg-indigo-500/10 px-4 py-2 text-right">
          <p className="text-xl font-bold text-indigo-300">{v.estimatedMarks}/{v.maxMarks}</p>
          <p className="text-[10px] text-slate-400">Provisional estimate</p>
        </div>
      </div>

      {criteria.length > 0 && (
        <div>
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Rubric breakdown</h4>
          <div className="space-y-2">
            {criteria.map((criterion,j)=>{
              const awarded = Number(criterion.awarded_marks ?? criterion.awardedMarks ?? 0);
              const maximum = Number(criterion.max_marks ?? criterion.maxMarks ?? 0);
              return (
                <div key={j} className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-slate-200">{criterion.criterion || criterion.name || `Criterion ${j+1}`}</p>
                    <span className="shrink-0 text-sm font-semibold text-indigo-300">{awarded}/{maximum}</span>
                  </div>
                  {criterion.explanation && <p className="mt-2 text-xs leading-5 text-slate-400">{criterion.explanation}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-3">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-300">Strengths</h4>
          {strengths.length ? <ul className="list-inside list-disc space-y-1 text-xs leading-5 text-slate-300">{strengths.map((item,j)=><li key={j}>{typeof item === "string" ? item : item.description || JSON.stringify(item)}</li>)}</ul> : <p className="text-xs text-slate-500">No strengths provided.</p>}
        </div>

        <div className="rounded-lg border border-amber-500/15 bg-amber-500/5 p-3">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">Missing concepts</h4>
          {missing.length ? <ul className="list-inside list-disc space-y-1 text-xs leading-5 text-slate-300">{missing.map((item,j)=><li key={j}>{typeof item === "string" ? item : item.description || JSON.stringify(item)}</li>)}</ul> : <p className="text-xs text-slate-500">No missing concepts identified.</p>}
        </div>
      </div>

      <div className="rounded-lg border border-red-500/15 bg-red-500/5 p-3">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-red-300">Factual inaccuracies</h4>
        {inaccuracies.length ? <ul className="list-inside list-disc space-y-1 text-xs leading-5 text-slate-300">{inaccuracies.map((item,j)=><li key={j}>{typeof item === "string" ? item : item.description || JSON.stringify(item)}</li>)}</ul> : <p className="text-xs text-slate-500">No factual inaccuracies identified.</p>}
      </div>

      {feedback && (
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">AI feedback</h4>
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">{feedback}</p>
        </div>
      )}

      {!criteria.length && (
        <p className="text-xs text-amber-300">Criterion-level evaluation details were not returned for this saved evaluation.</p>
      )}

      <p className="text-[11px] text-slate-500">AI-generated provisional evaluation. Teacher review and approval are required.</p>
    </section>
  );
})}{s.status==="evaluated"&&<form onSubmit={e=>{e.preventDefault();finalize(s,e.currentTarget);}} className="mt-4 grid gap-2 md:grid-cols-3"><input name="finalMarks" required type="number" min="0" max={active.totalMarks} step="0.5" defaultValue={s.estimatedTotal} placeholder="Teacher final marks" className="rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"/><input name="teacherFeedback" defaultValue={s.teacherFeedback} placeholder="Teacher feedback" className="rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"/><Button disabled={busy}>Save final marks</Button></form>}{s.status==="finalized"&&<Button className="mt-3" disabled={busy} onClick={()=>release(s)}>Release result</Button>}{s.status==="released"&&<p className="mt-2 text-xs text-emerald-400">Result released · Final: {s.finalMarks}</p>}</div>)}</Panel>}
  </div>;
}

function StudentAssessments() {
  const [items,setItems]=useState([]);const [active,setActive]=useState(null);const [answers,setAnswers]=useState({});const [result,setResult]=useState(null);const [error,setError]=useState("");const [busy,setBusy]=useState(false);
  const load=async()=>{try{const r=unwrap(await api.studentAssessments());setItems(r.assessments||[]);}catch(e){setError(getErrorMessage(e));}};
  useEffect(()=>{load();},[]);
  const open=async a=>{setError("");setResult(null);try{const r=unwrap(await api.studentAssessment(a._id));setActive(r.assessment);setAnswers({});}catch(e){setError(getErrorMessage(e));}};
  const submit=async e=>{e.preventDefault();setBusy(true);try{await api.submitAssessment(active._id,active.questions.map(q=>({questionId:q._id,answer:answers[q._id]||""})));setActive(null);await load();}catch(e){setError(getErrorMessage(e));}finally{setBusy(false);}};
  const viewResult=async a=>{try{const r=unwrap(await api.studentResult(a._id));setResult(r.result);}catch(e){setError(getErrorMessage(e));}};
  return <div><PageHeading eyebrow="Assessment workspace" title="My assessments" description="Complete assigned assessments and view results released by your teacher."/><ErrorMessage>{error}</ErrorMessage>
    {result&&<Panel className="mb-5 p-5"><h2 className="font-semibold text-white">{result.title} — Result</h2><p className="mt-2 text-2xl font-bold text-emerald-400">{result.finalMarks} / {result.totalMarks}</p><p className="mt-2 text-sm text-slate-300">{result.teacherFeedback||"No additional feedback."}</p><Button variant="ghost" className="mt-3" onClick={()=>setResult(null)}>Close result</Button></Panel>}
    {active?<Panel className="p-5"><h2 className="text-xl font-bold text-white">{active.title}</h2><p className="my-3 text-sm text-slate-400">{active.instructions}</p><form onSubmit={submit} className="space-y-5">{active.questions.map((q,i)=><div key={q._id}><label className="mb-2 block text-sm font-semibold text-white">{i+1}. {q.prompt} <span className="text-indigo-300">({q.maxMarks} marks)</span></label><textarea required value={answers[q._id]||""} onChange={e=>setAnswers(v=>({...v,[q._id]:e.target.value}))} rows={5} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm" placeholder="Write your answer..."/></div>)}<div className="flex gap-2"><Button disabled={busy}>Submit assessment</Button><Button type="button" variant="secondary" onClick={()=>setActive(null)}>Cancel</Button></div></form></Panel>:<div className="space-y-3">{items.map(a=><Panel key={a._id} className="flex flex-wrap items-center justify-between gap-3 p-4"><div><h3 className="font-semibold text-white">{a.title}</h3><p className="text-xs text-slate-400">{a.questions.length} question(s) · {a.totalMarks} marks · {a.submission?.status||"Not submitted"}</p></div>{a.submission?.status==="released"?<Button variant="secondary" onClick={()=>viewResult(a)}>View result</Button>:a.submission?<span className="text-xs text-amber-300">Submitted — awaiting teacher review</span>:<Button onClick={()=>open(a)}>Start assessment</Button>}</Panel>)}{items.length===0&&<Panel className="p-8 text-center text-sm text-slate-400">No assessments have been assigned yet.</Panel>}</div>}
  </div>;
}

function formatReportDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function ReportMetric({ label, value, detail }) {
  return (
    <Panel className="p-5">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">
        {value ?? "—"}
      </p>
      {detail && (
        <p className="mt-1 text-xs text-slate-500">{detail}</p>
      )}
    </Panel>
  );
}

function StudentResultsReport() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  async function loadResults() {
    setLoading(true);
    setError("");

    try {
      const response = unwrap(await api.studentResultsReport());
      setResults(Array.isArray(response.results) ? response.results : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadResults();
  }, []);

  const averagePercentage = results.length
    ? (
        results.reduce((sum, item) => {
          const total = Number(item.totalMarks);
          const marks = Number(item.finalMarks);

          return sum + (total > 0 ? (marks / total) * 100 : 0);
        }, 0) / results.length
      ).toFixed(1)
    : null;

  return (
    <div>
      <PageHeading
        eyebrow="Results and reporting"
        title="My Results"
        description="Review your released assessment results and feedback from teachers."
        action={
          <Button
            variant="secondary"
            onClick={loadResults}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
        }
      />

      <ErrorMessage>{error}</ErrorMessage>

      {!loading && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <ReportMetric
            label="Released results"
            value={results.length}
            detail="Assessments with teacher-released marks"
          />
          <ReportMetric
            label="Average percentage"
            value={averagePercentage === null
              ? "—"
              : `${averagePercentage}%`}
            detail="Average across released assessments"
          />
        </div>
      )}

      {loading ? (
        <Panel className="p-8">
          <Spinner label="Loading your results..." />
        </Panel>
      ) : results.length === 0 ? (
        <Panel className="p-10 text-center">
          <Award size={36} className="mx-auto mb-4 text-slate-600" />
          <h2 className="font-semibold text-white">
            No released results yet
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Your results will appear here after your teacher reviews and releases them.
          </p>
        </Panel>
      ) : (
        <div className="space-y-3">
          {results.map((item) => {
            const percentage = Number(item.totalMarks) > 0
              ? (
                  Number(item.finalMarks) /
                  Number(item.totalMarks)
                ) * 100
              : null;

            return (
              <Panel key={String(item.assessmentId)} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Released {formatReportDate(item.releasedAt)}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-400">
                      {item.finalMarks} / {item.totalMarks}
                    </p>
                    {percentage !== null && (
                      <p className="mt-1 text-xs text-slate-400">
                        {percentage.toFixed(1)}%
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                  <p className="text-xs text-slate-500">
                    Submitted {formatReportDate(item.submittedAt)}
                  </p>

                  <Button
                    variant="secondary"
                    onClick={() => setSelected(
                      selected?.assessmentId === item.assessmentId
                        ? null
                        : item
                    )}
                  >
                    {selected?.assessmentId === item.assessmentId
                      ? "Hide feedback"
                      : "View feedback"}
                  </Button>
                </div>

                {selected?.assessmentId === item.assessmentId && (
                  <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Teacher feedback
                    </h3>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                      {item.teacherFeedback || "No additional feedback was provided."}
                    </p>
                  </div>
                )}
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TeacherPerformanceReport() {
  const [overview, setOverview] = useState(null);
  const [assessmentReport, setAssessmentReport] = useState(null);
  const [studentReport, setStudentReport] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadOverview() {
    setLoading(true);
    setError("");
    setAssessmentReport(null);
    setStudentReport(null);

    try {
      const response = unwrap(await api.teacherReportOverview());
      setOverview(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  async function openAssessment(assessmentId) {
    setDetailLoading(true);
    setError("");
    setStudentReport(null);

    try {
      const response = unwrap(
        await api.teacherAssessmentReport(assessmentId)
      );
      setAssessmentReport(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDetailLoading(false);
    }
  }

  async function openStudent(studentId) {
    if (!studentId) return;

    setDetailLoading(true);
    setError("");

    try {
      const response = unwrap(
        await api.teacherStudentPerformance(studentId)
      );
      setStudentReport(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDetailLoading(false);
    }
  }

  const summary = overview?.summary;

  return (
    <div>
      <PageHeading
        eyebrow="Results and reporting"
        title="Performance"
        description="Monitor assessment activity and review released student results."
        action={
          <Button
            variant="secondary"
            onClick={loadOverview}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
        }
      />

      <ErrorMessage>{error}</ErrorMessage>

      {loading ? (
        <Panel className="p-8">
          <Spinner label="Loading performance overview..." />
        </Panel>
      ) : (
        <>
          <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <ReportMetric
              label="Assessments"
              value={summary?.assessmentCount ?? 0}
              detail="Assessments created by you"
            />
            <ReportMetric
              label="Assigned students"
              value={summary?.assignedStudentCount ?? 0}
              detail="Unique students across your assessments"
            />
            <ReportMetric
              label="Submissions"
              value={summary?.submissionCount ?? 0}
              detail="All recorded submissions"
            />
            <ReportMetric
              label="Released results"
              value={summary?.releasedCount ?? 0}
              detail="Teacher-finalised results released to students"
            />
            <ReportMetric
              label="Average marks"
              value={summary?.averageMarks == null
                ? "—"
                : Number(summary.averageMarks).toFixed(2)}
              detail="Across released submissions"
            />
            <ReportMetric
              label="Average percentage"
              value={summary?.averagePercentage == null
                ? "—"
                : `${Number(summary.averagePercentage).toFixed(1)}%`}
              detail="Normalised against assessment maximum marks"
            />
          </div>

          <Panel className="overflow-hidden">
            <div className="border-b border-slate-800 p-5">
              <h2 className="font-semibold text-white">
                Assessment performance
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Select an assessment to inspect its submissions and released results.
              </p>
            </div>

            {!overview?.assessments?.length ? (
              <div className="p-8 text-center text-sm text-slate-400">
                You have not created any assessments yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {overview.assessments.map((assessment) => (
                  <div
                    key={String(assessment.assessmentId)}
                    className="flex flex-wrap items-center justify-between gap-4 p-5"
                  >
                    <div className="min-w-0">
                      <h3 className="font-medium text-white">
                        {assessment.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {assessment.assignedStudentCount} assigned
                        {" · "}
                        {assessment.submissionCount} submissions
                        {" · "}
                        {assessment.releasedCount} released
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {assessment.status}
                        {" · "}
                        {assessment.totalMarks} maximum marks
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="hidden text-right sm:block">
                        <p className="text-sm font-semibold text-white">
                          {assessment.averageMarks == null
                            ? "—"
                            : `${assessment.averageMarks} avg.`}
                        </p>
                        <p className="text-xs text-slate-500">
                          Released results
                        </p>
                      </div>

                      <Button
                        variant="secondary"
                        disabled={detailLoading}
                        onClick={() => openAssessment(
                          assessment.assessmentId
                        )}
                      >
                        View report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </>
      )}

      {detailLoading && (
        <Panel className="mt-6 p-5">
          <Spinner label="Loading report details..." />
        </Panel>
      )}

      {assessmentReport && !detailLoading && (
        <Panel className="mt-7 overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Assessment report
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                {assessmentReport.assessment?.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {assessmentReport.assessment?.status}
                {" · "}
                {assessmentReport.assessment?.totalMarks} maximum marks
              </p>
            </div>

            <Button
              variant="ghost"
              onClick={() => {
                setAssessmentReport(null);
                setStudentReport(null);
              }}
            >
              Close
            </Button>
          </div>

          <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <ReportMetric
              label="Submissions"
              value={assessmentReport.summary?.submissionCount ?? 0}
            />
            <ReportMetric
              label="Evaluated"
              value={assessmentReport.summary?.evaluatedCount ?? 0}
            />
            <ReportMetric
              label="Released"
              value={assessmentReport.summary?.releasedCount ?? 0}
            />
            <ReportMetric
              label="Average released marks"
              value={assessmentReport.summary?.averageMarks ?? "—"}
            />
          </div>

          <div className="border-t border-slate-800 p-5">
            <h3 className="mb-4 font-semibold text-white">
              Student submissions
            </h3>

            {!assessmentReport.submissions?.length ? (
              <p className="text-sm text-slate-400">
                No submissions have been recorded for this assessment.
              </p>
            ) : (
              <div className="space-y-3">
                {assessmentReport.submissions.map((submission) => (
                  <div
                    key={String(submission.submissionId)}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-white">
                        {submission.student?.name || "Student account unavailable"}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {submission.student?.email || ""}
                        {" · "}
                        {submission.status}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Submitted {formatReportDate(submission.submittedAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {submission.status === "released" && (
                        <span className="text-sm font-semibold text-emerald-400">
                          {submission.finalMarks} / {assessmentReport.assessment?.totalMarks}
                        </span>
                      )}

                      {submission.student?.id && (
                        <Button
                          variant="secondary"
                          disabled={detailLoading}
                          onClick={() => openStudent(submission.student.id)}
                        >
                          <Users size={15} />
                          Student performance
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel>
      )}

      {studentReport && !detailLoading && (
        <Panel className="mt-7 overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Student performance
              </p>
              <h2 className="mt-1 text-lg font-semibold text-white">
                {studentReport.student?.name}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {studentReport.student?.email}
              </p>
            </div>

            <Button
              variant="ghost"
              onClick={() => setStudentReport(null)}
            >
              Close
            </Button>
          </div>

          <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <ReportMetric
              label="Assigned assessments"
              value={studentReport.summary?.assignedAssessmentCount ?? 0}
            />
            <ReportMetric
              label="Released results"
              value={studentReport.summary?.releasedResultCount ?? 0}
            />
            <ReportMetric
              label="Average marks"
              value={studentReport.summary?.averageMarks ?? "—"}
            />
            <ReportMetric
              label="Average percentage"
              value={studentReport.summary?.averagePercentage == null
                ? "—"
                : `${studentReport.summary.averagePercentage}%`}
            />
          </div>

          <div className="border-t border-slate-800 p-5">
            <h3 className="mb-4 font-semibold text-white">
              Released assessment results
            </h3>

            {!studentReport.results?.length ? (
              <p className="text-sm text-slate-400">
                No released results are available for this student.
              </p>
            ) : (
              <div className="space-y-3">
                {studentReport.results.map((result) => (
                  <div
                    key={String(result.assessmentId)}
                    className="rounded-xl border border-slate-800 bg-slate-950/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="font-medium text-white">
                          {result.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                          Released {formatReportDate(result.releasedAt)}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-emerald-400">
                        {result.finalMarks} / {result.totalMarks}
                      </p>
                    </div>

                    {result.percentage != null && (
                      <p className="mt-2 text-xs text-slate-400">
                        {result.percentage}% of available marks
                      </p>
                    )}

                    {result.teacherFeedback && (
                      <div className="mt-3 rounded-lg border border-slate-800 p-3">
                        <p className="mb-1 text-xs font-semibold text-slate-400">
                          Teacher feedback
                        </p>
                        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                          {result.teacherFeedback}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Panel>
      )}
    </div>
  );
}

function ReportsPage() {
  const { user } = useAuth();

  if (user?.role === "teacher") {
    return <TeacherPerformanceReport />;
  }

  if (user?.role === "student") {
    return <StudentResultsReport />;
  }

  return (
    <Panel className="p-8 text-center">
      <h2 className="font-semibold text-white">
        Reporting access unavailable
      </h2>
      <p className="mt-2 text-sm text-slate-400">
        Your account does not have access to these reports.
      </p>
    </Panel>
  );
}
function AdminUsersPage() {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1
  });

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      setLoading(true);
      setError("");

      try {
        const result = unwrap(await api.adminUsers({
          page,
          limit: 20,
          search: appliedSearch,
          role: roleFilter,
          status: statusFilter
        }));

        if (!active) return;

        setUsers(Array.isArray(result.users) ? result.users : []);
        setPagination(result.pagination || {
          page,
          limit: 20,
          total: 0,
          totalPages: 1
        });
      } catch (err) {
        if (active) setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUsers();

    return () => {
      active = false;
    };
  }, [page, appliedSearch, roleFilter, statusFilter]);

  function submitSearch(event) {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
    setNotice("");
  }

  async function updateAccount(account, field, value) {
    const currentUserId = currentUser?._id || currentUser?.id;

    if (String(account._id) === String(currentUserId)) {
      setError("You cannot change your own administrator account.");
      return;
    }

    const fieldLabel = field === "role" ? "role" : "account status";

    if (!window.confirm(
      `Change ${account.name}'s ${fieldLabel} to "${value}"?`
    )) {
      return;
    }

    setUpdatingId(account._id);
    setError("");
    setNotice("");

    try {
      const result = unwrap(
        field === "role"
          ? await api.adminUpdateUserRole(account._id, value)
          : await api.adminUpdateUserStatus(account._id, value)
      );

      const updatedUser = result.user || result;

      setUsers((current) => current.map((item) =>
        item._id === account._id
          ? { ...item, ...updatedUser }
          : item
      ));

      setNotice(
        `${updatedUser.name || account.name}'s ${fieldLabel} was updated successfully.`
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUpdatingId("");
    }
  }

  const total = Number(pagination.total) || 0;
  const totalPages = Math.max(
    1,
    Number(pagination.totalPages) ||
      Math.ceil(total / (Number(pagination.limit) || 20))
  );

  function formatDate(value) {
    if (!value) return "Never";

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? "—"
      : date.toLocaleString();
  }

  function statusClass(status) {
    if (status === "active") {
      return "border-emerald-500/20 bg-emerald-500/10 text-emerald-300";
    }

    if (status === "suspended") {
      return "border-red-500/20 bg-red-500/10 text-red-300";
    }

    return "border-amber-500/20 bg-amber-500/10 text-amber-300";
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">
            Administration
          </p>
          <h1 className="text-2xl font-bold text-white md:text-3xl">
            User management
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            View registered accounts and manage user roles and account status.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
          <p className="text-xs text-slate-500">Registered accounts</p>
          <p className="mt-1 text-xl font-bold text-white">{total}</p>
        </div>
      </div>

      <Panel className="p-4 md:p-5">
        <form
          onSubmit={submitSearch}
          className="flex flex-col gap-3 lg:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name or email..."
              maxLength={100}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-indigo-500"
            />
          </div>

          <Button type="submit">
            <Search size={16} />
            Search
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSearchInput("");
              setAppliedSearch("");
              setRoleFilter("");
              setStatusFilter("");
              setPage(1);
              setNotice("");
            }}
          >
            <RefreshCw size={16} />
            Reset
          </Button>
        </form>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-medium text-slate-400">
            Filter by role
            <select
              value={roleFilter}
              onChange={(event) => {
                setRoleFilter(event.target.value);
                setPage(1);
                setNotice("");
              }}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"
            >
              <option value="">All roles</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Administrator</option>
            </select>
          </label>

          <label className="text-xs font-medium text-slate-400">
            Filter by status
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setPage(1);
                setNotice("");
              }}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white"
            >
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </label>
        </div>
      </Panel>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {notice && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          {notice}
        </div>
      )}

      <Panel className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
          <div>
            <h2 className="font-semibold text-white">Registered users</h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {users.length} of {total} accounts on this page.
            </p>
          </div>
          <span className="text-xs text-slate-500">
            Page {page} of {totalPages}
          </span>
        </div>

        {loading ? (
          <Spinner label="Loading user accounts..." />
        ) : users.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Users size={30} className="mx-auto text-slate-600" />
            <h3 className="mt-4 font-semibold text-white">No users found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-950/70 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">User</th>
                  <th className="px-5 py-4 font-semibold">Role</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Registered</th>
                  <th className="px-5 py-4 font-semibold">Last login</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {users.map((account) => {
                  const isSelf = String(account._id) === String(
                    currentUser?._id || currentUser?.id
                  );
                  const isUpdating = updatingId === account._id;

                  return (
                    <tr key={account._id} className="align-top">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-white">
                          {account.name}
                          {isSelf && (
                            <span className="ml-2 text-[10px] font-medium text-indigo-300">
                              YOU
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {account.email}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <select
                          aria-label={`Change role for ${account.name}`}
                          value={account.role}
                          disabled={isSelf || isUpdating}
                          onChange={(event) =>
                            updateAccount(account, "role", event.target.value)
                          }
                          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="student">Student</option>
                          <option value="teacher">Teacher</option>
                          <option value="admin">Administrator</option>
                        </select>
                      </td>

                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          <span className={cn(
                            "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize",
                            statusClass(account.status)
                          )}>
                            {account.status}
                          </span>

                          <select
                            aria-label={`Change status for ${account.name}`}
                            value={account.status}
                            disabled={isSelf || isUpdating}
                            onChange={(event) =>
                              updateAccount(account, "status", event.target.value)
                            }
                            className="block rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                          </select>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-400">
                        {formatDate(account.createdAt)}
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-400">
                        {formatDate(account.lastLoginAt)}
                        {isUpdating && (
                          <p className="mt-2 text-indigo-300">Updating...</p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-5 py-4">
          <p className="text-xs text-slate-500">
            {total} total account{total === 1 ? "" : "s"}
          </p>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={loading || page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={loading || page >= totalPages}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            >
              Next
              <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      </Panel>
    </div>
  );
}
function NotFound() {
  const { user } = useAuth();

  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold text-white">Page not found</h1>
      <p className="mt-2 text-slate-400">The page you're looking for doesn't exist.</p>
      <NavLink
        to={user ? getHomePath(user.role) : "/login"}
        className="mt-5 inline-block text-indigo-400"
      >
        Return to your workspace
      </NavLink>
    </div>
  );
}
export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <Spinner label="Loading Note AI..." />;

  const learningRoles = ["student", "teacher"];

  return (
    <Routes>
      <Route
        path="/login"
        element={user
          ? <Navigate to={getHomePath(user.role)} replace />
          : <AuthPage mode="login" />}
      />

      <Route
        path="/register"
        element={user
          ? <Navigate to={getHomePath(user.role)} replace />
          : <AuthPage mode="register" />}
      />

      <Route
        path="/"
        element={
          <Navigate
            to={user ? getHomePath(user.role) : "/login"}
            replace
          />
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AppLayout><AdminUsersPage /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute roles={learningRoles}>
            <AppLayout><Dashboard /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/documents"
        element={
          <ProtectedRoute roles={learningRoles}>
            <AppLayout><DocumentsPage /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/documents/:id"
        element={
          <ProtectedRoute roles={learningRoles}>
            <AppLayout><DocumentWorkspace /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/assessments"
        element={
          <ProtectedRoute roles={learningRoles}>
            <AppLayout><AssessmentsPage /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute roles={learningRoles}>
            <AppLayout><ReportsPage /></AppLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}