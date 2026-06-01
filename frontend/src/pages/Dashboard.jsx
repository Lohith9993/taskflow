import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import './Dashboard.css';

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: 'var(--todo)', bg: 'var(--todo-bg)' },
  { id: 'in_progress', label: 'In Progress', color: 'var(--progress)', bg: 'var(--progress-bg)' },
  { id: 'done', label: 'Done', color: 'var(--done)', bg: 'var(--done-bg)' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();
  const [modal, setModal] = useState(null); // null | 'new' | task object
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description?.toLowerCase().includes(search.toLowerCase())
  );
  const byStage = (stage) => filtered.filter(t => t.stage === stage);
  const totalDone = tasks.filter(t => t.stage === 'done').length;

  const handleSave = async (form) => {
    setSaving(true);
    try {
      if (modal === 'new') {
        await createTask(form);
        toast('Task created!');
      } else {
        await updateTask(modal.id, form);
        toast('Task updated!');
      }
    } catch (e) {
      toast(e.message, 'error');
      throw e;
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    setDeleting(id);
    try {
      await deleteTask(id);
      toast('Task deleted');
    } catch (e) {
      toast(e.message, 'error');
    } finally { setDeleting(null); }
  };

  const handleStageChange = async (task, newStage) => {
    try {
      await updateTask(task.id, { stage: newStage });
      toast('Task moved');
    } catch (e) {
      toast(e.message, 'error');
    }
  };

  return (
    <div className="dash">
      {/* Header */}
      <header className="dash-header">
        <div className="dash-logo">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="var(--accent)" />
            <path d="M8 12h10M8 16h6M8 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="22" cy="20" r="4" fill="white" fillOpacity="0.3" stroke="white" strokeWidth="1.5" />
            <path d="M20.5 20l1 1 2-2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="dash-brand">TaskFlow</span>
        </div>

        <div className="dash-search">
          <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input className="search-input" placeholder="Search tasks…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="dash-user">
          <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <span className="user-name">{user?.name?.split(' ')[0]}</span>
          <button className="btn btn-ghost dash-logout" onClick={logout}>Sign out</button>
        </div>
      </header>

      {/* Subheader */}
      <div className="dash-sub">
        <div>
          <h1 className="dash-title">My Workspace</h1>
          {tasks.length > 0 && (
            <p className="dash-stats">{tasks.length} tasks · {totalDone} completed</p>
          )}
        </div>
        <button className="btn btn-primary" onClick={() => setModal('new')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
          New Task
        </button>
      </div>

      {/* Board */}
      {loading ? (
        <div className="dash-loading">
          <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
          <span>Loading tasks…</span>
        </div>
      ) : error ? (
        <div className="dash-error">
          <div className="error-box">{error}</div>
        </div>
      ) : (
        <div className="board">
          {COLUMNS.map(col => {
            const colTasks = byStage(col.id);
            return (
              <div key={col.id} className="column">
                <div className="column-header">
                  <div className="column-title-row">
                    <span className="column-dot" style={{ background: col.color }} />
                    <span className="column-title">{col.label}</span>
                    <span className="column-count" style={{ background: col.bg, color: col.color }}>
                      {colTasks.length}
                    </span>
                  </div>
                </div>
                <div className="column-body">
                  {colTasks.length === 0 ? (
                    <div className="column-empty">
                      {search ? 'No matching tasks' : 'No tasks here yet'}
                    </div>
                  ) : (
                    colTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={(t) => setModal(t)}
                        onDelete={handleDelete}
                        onStageChange={handleStageChange}
                        deleting={deleting === task.id}
                      />
                    ))
                  )}
                  {col.id === 'todo' && !search && (
                    <button className="add-task-btn" onClick={() => setModal('new')}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                      Add task
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modal && (
        <TaskModal
          task={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
          loading={saving}
        />
      )}
    </div>
  );
}
