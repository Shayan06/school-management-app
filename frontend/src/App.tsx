import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

type AuthMode = 'login' | 'signup'

interface User {
  id: string
  name: string | null
  email: string
}

interface Student {
  id: string
  name: string | null
  email: string
  role: { role: string }
  createdAt: string
  school: { name: string } | null
}

interface LoginResult {
  user: User
  token: string
}

interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
}

interface ToastMessage {
  message: string
}

async function post<T>(path: string, values: object): Promise<T> {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  const result = (await response.json()) as ApiResponse<T>

  if (!response.ok || !result.success || result.data === undefined) {
    throw new Error(result.message || 'Unable to complete your request.')
  }

  return result.data
}

async function get<T>(
  path: string,
  token: string,
  fallbackMessage: string,
): Promise<T> {
  const response = await fetch(path, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const result = (await response.json()) as ApiResponse<T>

  if (!response.ok || !result.success || result.data === undefined) {
    throw new Error(result.message || fallbackMessage)
  }

  return result.data
}

function App() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [user, setUser] = useState<User | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [studentsLoading, setStudentsLoading] = useState(false)
  const [schoolName, setSchoolName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!toast) return

    const timeout = window.setTimeout(() => setToast(null), 5000)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setToast(null)
    setNotice('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setToast(null)
    setNotice('')
    setSubmitting(true)

    try {
      if (mode === 'signup') {
        await post<User>('/api/auth/signup', { schoolName, email, password })
        setMode('login')
        setPassword('')
        setNotice('Account created. Sign in to continue.')
      } else {
        const credentials = await post<LoginResult>('/api/auth/login', { email, password })
        const profile = await get<User>(
          '/api/user/me',
          credentials.token,
          'Unable to load your profile.',
        )
        setUser(profile)
        setStudentsLoading(true)

        try {
          const studentList = await get<Student[]>(
            '/api/student/students',
            credentials.token,
            'Unable to load students.',
          )
          setStudents(studentList)
        } catch (studentError) {
          setStudents([])
          setToast({
            message:
              studentError instanceof Error
                ? studentError.message
                : 'Unable to load students.',
          })
        } finally {
          setStudentsLoading(false)
        }
      }
    } catch (submitError) {
      setToast({
        message:
          submitError instanceof Error
            ? submitError.message
            : 'Unable to complete your request. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (user) {
    return (
      <div className="student-layout">
        {toast && (
          <div className="error-toast" role="alert">
            <span className="error-toast-icon" aria-hidden="true">!</span>
            <p>{toast.message}</p>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss error">
              ×
            </button>
          </div>
        )}
        <aside className="app-sidebar">
          <a className="sidebar-brand" href="#students">
            <span className="sidebar-brand-mark" aria-hidden="true">✦</span>
            <span>Learning space</span>
          </a>
          <p className="sidebar-caption">WORKSPACE</p>
          <nav className="sidebar-nav" aria-label="Main navigation">
            <a className="sidebar-link active" href="#students" aria-current="page">
              <span className="sidebar-link-icon" aria-hidden="true">▤</span>
              Students
            </a>
          </nav>
          <div className="sidebar-account">
            <span className="sidebar-avatar">
              {(user.name || user.email).charAt(0).toUpperCase()}
            </span>
            <span className="sidebar-account-info">
              <strong>{user.name || 'Account'}</strong>
              <small>{user.email}</small>
            </span>
            <button
              type="button"
              className="sidebar-logout"
              onClick={() => setUser(null)}
              aria-label="Sign out"
              title="Sign out"
            >
              ↗
            </button>
          </div>
        </aside>

        <main className="student-main" id="students">
          <header className="student-topbar">
            <p>Workspace <span>/</span> Student</p>
            <span className="topbar-initial">{(user.name || user.email).charAt(0).toUpperCase()}</span>
          </header>
          <section className="student-content">
            <div className="student-heading">
              <div>
                <p className="eyebrow">DIRECTORY</p>
                <h1>Students</h1>
              </div>
              <span className="student-count">
                {studentsLoading ? 'Loading…' : `${students.length} students`}
              </span>
            </div>
            <section className="student-list" aria-label="Student list">
              <div className="list-heading" aria-hidden="true">
                <span>Student</span>
                <span>School</span>
                <span>Role</span>
                <span>Joined</span>
              </div>
              {studentsLoading && <p className="list-message">Loading students…</p>}
              {!studentsLoading && students.length === 0 && (
                <p className="list-message">No students found.</p>
              )}
              {!studentsLoading && students.length > 0 && (
                <ul>
                  {students.map((student) => (
                    <li className="student-row" key={student.id}>
                      <span className="student-name">
                        <span className="student-avatar">
                          {(student.name || student.email).charAt(0).toUpperCase()}
                        </span>
                        <span className="student-identity">
                          <strong>{student.name || 'Unnamed student'}</strong>
                          <small>{student.email}</small>
                        </span>
                      </span>
                      <span className="student-school">{student.school?.name || '—'}</span>
                      <span className="student-role">{student.role.role}</span>
                      <time className="student-joined" dateTime={student.createdAt}>
                        {new Date(student.createdAt).toLocaleDateString()}
                      </time>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </section>
        </main>
      </div>
    )
  }

  return (
    <main className="auth-page">
      {toast && (
        <div className="error-toast" role="alert">
          <span className="error-toast-icon" aria-hidden="true">!</span>
          <p>{toast.message}</p>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss error">
            ×
          </button>
        </div>
      )}
      <section className="auth-card">
        <div className="brand-mark" aria-hidden="true">✦</div>
        <p className="eyebrow">SCHOOL MANAGEMENT PLATFORM</p>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        <p className="auth-description">
          {mode === 'login' ? 'Sign in to your account.' : 'Create your workspace to get started.'}
        </p>

        <div className="auth-tabs" role="tablist" aria-label="Account options">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => changeMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => changeMode('signup')}
          >
            Sign up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <label className="field">
                <span>School name</span>
                <input
                  autoComplete="organization"
                  minLength={2}
                  required
                  value={schoolName}
                  onChange={(event) => setSchoolName(event.target.value)}
                  placeholder="Your school name"
                />
              </label>
            </>
          )}

          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@school.edu"
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={mode === 'signup' ? 8 : undefined}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder={mode === 'signup' ? 'At least 8 characters' : 'Enter your password'}
            />
          </label>

          {notice && <p className="form-message success" role="status">{notice}</p>}

          <button
            type="submit"
            className="submit-button"
            disabled={submitting}
          >
            {submitting ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default App
