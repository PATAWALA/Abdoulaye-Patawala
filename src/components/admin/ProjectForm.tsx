'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import FormField from '@/components/admin/FormField';
import SubmitButton from '@/components/admin/SubmitButton';
import ImageUpload from '@/components/admin/ImageUpload';
import SectionsEditor from '@/components/admin/SectionsEditor';
import { btnOutline, field } from '@/components/admin/ui';
import { parseSections, sectionsToHtml, type CaseSection } from '@/lib/case-study';

export const projectTypes = [
  { value: 'site-web', label: 'Site web / Application' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'automatisation', label: 'Automatisation' },
  { value: 'entonnoir', label: 'Tunnel de conversion' },
  { value: 'saas', label: 'SaaS' },
  { value: 'vitrine', label: 'Site vitrine' },
  { value: 'institutionnel', label: 'Site institutionnel' },
  { value: 'evenementiel', label: 'Événementiel' },
];

export interface ProjectFormValues {
  title: string;
  category: string;
  type: string;
  description: string;
  result: string;
  link: string;
  slug: string;
  content: string;
  published: boolean;
  featured: boolean;
}

export const emptyProject: ProjectFormValues = {
  title: '',
  category: '',
  type: 'site-web',
  description: '',
  result: '',
  link: '',
  slug: '',
  content: '',
  published: true,
  featured: false,
};

interface Props {
  initial?: ProjectFormValues;
  initialImage?: string;
  submitLabel: string;
  onSubmit: (values: ProjectFormValues, imageUrl: string) => Promise<string | null>;
}

/** Formulaire partagé : « Nouveau projet » et « Modifier le projet ». */
export default function ProjectForm({ initial = emptyProject, initialImage = '', submitLabel, onSubmit }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectFormValues>(initial);
  const [sections, setSections] = useState<CaseSection[]>(() => parseSections(initial.content));
  const [imageUrl, setImageUrl] = useState(initialImage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('Ajoutez une image avant d’enregistrer.');
      return;
    }
    setError('');
    setLoading(true);
    const failure = await onSubmit({ ...form, content: sectionsToHtml(sections) }, imageUrl);
    if (failure) {
      setError(failure);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 border-t border-ink pt-8">
      <ImageUpload onUpload={(url) => setImageUrl(url)} currentImage={imageUrl} />

      <FormField label="Titre du projet" name="title" value={form.title} onChange={handleChange} required />

      <div>
        <label htmlFor="type" className="label mb-2 block">Type de projet</label>
        <select id="type" name="type" value={form.type} onChange={handleChange} className={field}>
          {projectTypes.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <FormField label="Catégorie" name="category" value={form.category} onChange={handleChange} required />
      <FormField
        label="Adresse de la page"
        name="slug"
        value={form.slug}
        onChange={handleChange}
        required
        hint="Sans espaces, par exemple : apiad-lms"
      />
      <FormField label="Description" name="description" value={form.description} onChange={handleChange} type="textarea" required rows={4} />
      <FormField label="Résultat obtenu" name="result" value={form.result} onChange={handleChange} required />
      <FormField label="Lien du projet (facultatif)" name="link" value={form.link} onChange={handleChange} type="url" />

      <SectionsEditor sections={sections} onChange={setSections} />

      {/* Visibilité */}
      <fieldset className="space-y-3 rounded-ui border border-ink p-4 md:p-5">
        <legend className="label px-2">Sur le site</legend>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
            className="mt-1 size-5 accent-accent"
          />
          <span>
            <span className="block font-semibold">Publié</span>
            <span className="block text-sm text-ink-2">Décoché, le projet reste un brouillon : il n’apparaît nulle part sur le site.</span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
            className="mt-1 size-5 accent-accent"
          />
          <span>
            <span className="block font-semibold">À la une sur l’accueil</span>
            <span className="block text-sm text-ink-2">Les deux premiers projets à la une, dans l’ordre de la liste, sont montrés sur la page d’accueil.</span>
          </span>
        </label>
      </fieldset>

      {error && <p role="alert" className="border-l-2 border-accent pl-4 text-sm text-accent">{error}</p>}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <SubmitButton loading={loading} label={submitLabel} />
        <button type="button" onClick={() => router.back()} className={btnOutline}>
          Annuler
        </button>
      </div>
    </form>
  );
}
