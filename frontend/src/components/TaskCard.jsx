import './TaskCard.css';

const STAGE_MAP = {
  todo: { label: 'To Do', cls: 'stage-todo', dot: '#f59e0b' },
  in_progress: { label: 'In Progress', cls: 'stage-in_progress', dot: '#6366f1' },
  done: { label: 'Done', cls: 'stage-done', dot: '#22c55e' },
};

const STAGES = ['todo', 'in_progress', 'done'];

export default function TaskCard({ task, onEdit, onDelete, onStageChange, deleting }) {
  const s = STAGE_MAP[task.stage];
  const currentIdx = STAGES.indexOf(task.stage);

  return (
    <div className="task-card fade-in">
      <div className="task-card-header">
        <span className={`stage-pill ${s.cls}`}>
          <span className="dot" style={{ background: s.dot }} />
          {s.label}
        </span>
        <div className="task-card-actions">
          <button className="icon-btn" title="Edit" onClick={() => onEdit(task)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button className="icon-btn icon-btn-danger" title="Delete" onClick={() => onDelete(task.id)} disabled={deleting}>
            {deleting ? (
              <span className="spinner" style={{ width: 12, height: 12, borderWidth: 1.5 }} />
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-footer">
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
        <div className="task-stage-btns">
          {currentIdx > 0 && (
            <button className="stage-btn stage-btn-prev" onClick={() => onStageChange(task, STAGES[currentIdx - 1])}>
              ← {STAGE_MAP[STAGES[currentIdx - 1]].label}
            </button>
          )}
          {currentIdx < STAGES.length - 1 && (
            <button className="stage-btn stage-btn-next" onClick={() => onStageChange(task, STAGES[currentIdx + 1])}>
              {STAGE_MAP[STAGES[currentIdx + 1]].label} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
