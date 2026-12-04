import { useEffect, useRef, useState } from 'react';import type { FormEvent } from 'react';
import type { TaskDraft } from '../api/types';
import { PRIORITIES, PRIORITY_LABELS, isPriority } from '../data/labels';
import { todayISO } from '../utils/tasks';
import { validateTaskForm } from '../utils/validation';
import type { TaskFormValues } from '../utils/validation';

interface TaskFormProps {
  onCreate: (draft: TaskDraft) => void;
}

const EMPTY_VALUES: TaskFormValues = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  dueDate: '',
};

export function TaskForm({ onCreate }: TaskFormProps) {
  const [values, setValues] = useState<TaskFormValues>(EMPTY_VALUES);
  const [submitted, setSubmitted] = useState(false);
  const errors = validateTaskForm(values);
  const hasErrors = Object.keys(errors).length > 0;

  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function updateField<K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors) return;

    onCreate({
      title: values.title.trim(),
      description: values.description.trim(),
      priority: values.priority,
      dueDate: values.dueDate === '' ? null : values.dueDate,
    });
    setValues(EMPTY_VALUES);
    setSubmitted(false);
    titleRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-2"
    >
      <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
        Titre
        <input
          ref={titleRef}
          type="text"
          value={values.title}
          onChange={(e) => updateField('title', e.target.value)}
          className="rounded border border-slate-300 px-2 py-1.5 font-normal"
        />
        {submitted && errors.title && (
          <span role="alert" className="text-xs font-normal text-red-600">
            {errors.title}
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
        Priorité
        <select
          value={values.priority}
          onChange={(e) => {
            const value = e.target.value;
            if (isPriority(value)) updateField('priority', value);
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1.5 font-normal"
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-slate-700 md:col-span-2">
        Description
        <textarea
          value={values.description}
          onChange={(e) => updateField('description', e.target.value)}
          rows={2}
          className="rounded border border-slate-300 px-2 py-1.5 font-normal"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
        Échéance (optionnelle)
        <input
          type="date"
          value={values.dueDate}
          min={todayISO()}
          onChange={(e) => updateField('dueDate', e.target.value)}
          className="rounded border border-slate-300 px-2 py-1.5 font-normal"
        />
        {submitted && errors.dueDate && (
          <span role="alert" className="text-xs font-normal text-red-600">
            {errors.dueDate}
          </span>
        )}
      </label>

      <div className="flex items-end">
        <button
          type="submit"
          className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Ajouter la tâche
        </button>
      </div>
    </form>
  );
}