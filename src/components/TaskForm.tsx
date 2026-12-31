import { useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import type { TaskInput } from '../types/task';
import { validateTask } from '../utils/validation';

interface TaskFormProps {
  initialValues: TaskInput;
  submitLabel: string;
  onSubmit: (values: TaskInput) => Promise<void>;
  onCancel: () => void;
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function TaskForm({ initialValues, submitLabel, onSubmit, onCancel }: TaskFormProps) {
  const [values, setValues] = useState<TaskInput>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof TaskInput, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = validateTask(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (event: ChangeEvent<FieldElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const markTouched = (event: FocusEvent<FieldElement>) => {
    const name = event.target.name as keyof TaskInput;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const errorFor = (name: keyof TaskInput): string | undefined =>
    touched[name] ? errors[name] : undefined;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;

    setSubmitting(true);
    setServerError(null);
    try {
      await onSubmit({ ...values, title: values.title.trim(), category: values.category.trim() });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not save the task');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverError && <div className="alert alert-danger" role="alert">{serverError}</div>}

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Title</label>
        <input
          id="title" name="title" type="text"
          value={values.title} onChange={handleChange} onBlur={markTouched}
          className={`form-control${errorFor('title') ? ' is-invalid' : ''}`}
          aria-invalid={errorFor('title') ? 'true' : 'false'}
          aria-describedby={errorFor('title') ? 'title-error' : undefined}
        />
        {errorFor('title') && <div id="title-error" className="invalid-feedback">{errorFor('title')}</div>}
      </div>

      <div className="mb-3">
        <label htmlFor="description" className="form-label">Description</label>
        <textarea
          id="description" name="description" rows={3}
          value={values.description} onChange={handleChange} onBlur={markTouched}
          className={`form-control${errorFor('description') ? ' is-invalid' : ''}`}
          aria-invalid={errorFor('description') ? 'true' : 'false'}
          aria-describedby={errorFor('description') ? 'description-error' : undefined}
        />
        {errorFor('description') && <div id="description-error" className="invalid-feedback">{errorFor('description')}</div>}
        <div className="form-text">{values.description.length}/200</div>
      </div>

      <div className="row">
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="status" className="form-label">Status</label>
          <select id="status" name="status" className="form-select" value={values.status} onChange={handleChange}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="priority" className="form-label">Priority</label>
          <select id="priority" name="priority" className="form-select" value={values.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="category" className="form-label">Category</label>
          <input
            id="category" name="category" type="text"
            value={values.category} onChange={handleChange} onBlur={markTouched}
            className={`form-control${errorFor('category') ? ' is-invalid' : ''}`}
            aria-invalid={errorFor('category') ? 'true' : 'false'}
            aria-describedby={errorFor('category') ? 'category-error' : undefined}
          />
          {errorFor('category') && <div id="category-error" className="invalid-feedback">{errorFor('category')}</div>}
        </div>
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="dueDate" className="form-label">Due date</label>
          <input
            id="dueDate" name="dueDate" type="date"
            value={values.dueDate} onChange={handleChange} onBlur={markTouched}
            className={`form-control${errorFor('dueDate') ? ' is-invalid' : ''}`}
            aria-invalid={errorFor('dueDate') ? 'true' : 'false'}
            aria-describedby={errorFor('dueDate') ? 'dueDate-error' : undefined}
          />
          {errorFor('dueDate') && <div id="dueDate-error" className="invalid-feedback">{errorFor('dueDate')}</div>}
        </div>
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
