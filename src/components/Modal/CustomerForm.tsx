import { useState, type FormEvent } from 'react';
import type { Customer, CustomerFormData, ColumnId } from '@/types/customer';
import { COLUMN_IDS } from '@/types/customer';
import { COLUMNS } from '@/constants/columns';
import { Button } from '@/components/UI/Button';

interface CustomerFormProps {
  initialData?: Customer;
  onSubmit: (data: CustomerFormData) => void;
  onCancel: () => void;
}

type FormFields = {
  name: string;
  age: string;
  job: string;
  source: string;
  notes: string;
  phone: string;
  email: string;
  nextAppointment: string;
  columnId: ColumnId;
  archived: boolean;
};

function buildInitialFields(data?: Customer): FormFields {
  return {
    name: data?.name ?? '',
    age: data?.age?.toString() ?? '',
    job: data?.job ?? '',
    source: data?.source ?? '',
    notes: data?.notes ?? '',
    phone: data?.phone ?? '',
    email: data?.email ?? '',
    nextAppointment: data?.nextAppointment?.slice(0, 10) ?? '', // date input needs YYYY-MM-DD
    columnId: data?.columnId ?? COLUMN_IDS.POTENZIALE,
    archived: data?.archived ?? false,
  };
}

export function CustomerForm({ initialData, onSubmit, onCancel }: CustomerFormProps) {
  const [fields, setFields] = useState<FormFields>(buildInitialFields(initialData));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data: CustomerFormData = {
      name: fields.name.trim(),
      columnId: fields.columnId,
      archived: fields.archived,
      age: fields.age ? parseInt(fields.age, 10) : undefined,
      job: fields.job.trim() || undefined,
      source: fields.source.trim() || undefined,
      notes: fields.notes.trim() || undefined,
      phone: fields.phone.trim() || undefined,
      email: fields.email.trim() || undefined,
      nextAppointment: fields.nextAppointment
        ? new Date(fields.nextAppointment).toISOString()
        : undefined,
    };
    onSubmit(data);
  };

  const isEdit = Boolean(initialData);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name – required */}
      <Field label="Name *">
        <input
          name="name"
          value={fields.name}
          onChange={handleChange}
          required
          autoFocus
          placeholder="Max Mustermann"
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Telefon">
          <input
            name="phone"
            type="tel"
            value={fields.phone}
            onChange={handleChange}
            placeholder="+49 123 456789"
            className={inputClass}
          />
        </Field>
        <Field label="E-Mail">
          <input
            name="email"
            type="email"
            value={fields.email}
            onChange={handleChange}
            placeholder="max@beispiel.de"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Alter">
          <input
            name="age"
            type="number"
            min={1}
            max={120}
            value={fields.age}
            onChange={handleChange}
            placeholder="42"
            className={inputClass}
          />
        </Field>
        <Field label="Beruf">
          <input
            name="job"
            value={fields.job}
            onChange={handleChange}
            placeholder="Entwickler"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Quelle">
          <input
            name="source"
            value={fields.source}
            onChange={handleChange}
            placeholder="Empfehlung, Messe …"
            className={inputClass}
          />
        </Field>
        <Field label="Nächster Termin">
          <input
            name="nextAppointment"
            type="date"
            value={fields.nextAppointment}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Spalte">
        <select
          name="columnId"
          value={fields.columnId}
          onChange={handleChange}
          className={inputClass}
        >
          {COLUMNS.map((col) => (
            <option key={col.id} value={col.id}>
              {col.title}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Notizen">
        <textarea
          name="notes"
          value={fields.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Freitext …"
          className={`${inputClass} resize-none`}
        />
      </Field>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button type="submit" variant="primary">
          {isEdit ? 'Speichern' : 'Erstellen'}
        </Button>
      </div>
    </form>
  );
}

// Local helpers – only used in this file
const inputClass =
  'w-full px-3 py-2 text-sm border border-gray-300 rounded-xl bg-white ' +
  'focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary ' +
  'transition-colors duration-fast placeholder:text-gray-400';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-gray-600">{label}</span>
      {children}
    </label>
  );
}
