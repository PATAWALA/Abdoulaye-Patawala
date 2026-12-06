// src/components/admin/ImageUpload.tsx

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { createClientComponent } from '@/lib/supabase/client';

interface ImageUploadProps {
  onUpload: (url: string) => void;
  currentImage?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onUpload, currentImage }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClientComponent();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Le fichier est trop volumineux (max 5MB).');
      setUploading(false);
      return;
    }

    // Vérifier le type
    if (!file.type.startsWith('image/')) {
      setError('Le fichier doit être une image (PNG, JPG, WEBP).');
      setUploading(false);
      return;
    }

    // ✅ Sanitisation du nom de fichier (ASCII uniquement)
    const sanitizedName = file.name
      .normalize('NFD')                          // Décompose les accents (é -> e + ´)
      .replace(/[\u0300-\u036f]/g, '')           // Supprime les accents
      .replace(/[^a-zA-Z0-9.-]/g, '-')           // Remplace tout caractère non autorisé par un tiret
      .replace(/-+/g, '-')                        // Évite les tirets multiples
      .toLowerCase();

    const fileName = `${Date.now()}-${sanitizedName}`;

    const { data, error: uploadError } = await supabase.storage
      .from('projects')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      setError(`Erreur d'upload : ${uploadError.message}`);
      setUploading(false);
      return;
    }

    // Récupérer l'URL publique
    const { data: urlData } = supabase.storage
      .from('projects')
      .getPublicUrl(data.path);

    const publicUrl = urlData.publicUrl;
    
    setPreview(publicUrl);
    onUpload(publicUrl);
    setUploading(false);
  };

  return (
    <div>
      <p className="label mb-2">Image du projet <span className="text-accent">*</span></p>
      <div className="overflow-hidden rounded-ui border border-dashed border-ink bg-paper transition-colors hover:bg-paper-2">
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="peer sr-only"
          id="image-upload"
          disabled={uploading}
        />
        <label
          htmlFor="image-upload"
          className="block cursor-pointer p-4 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent"
        >
          {preview ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-[calc(var(--radius-ui)-4px)]">
              <Image src={preview} alt="Aperçu de l’image du projet" fill className="object-cover" sizes="(max-width: 1000px) 100vw, 800px" />
            </div>
          ) : null}
          <span className="mt-0 block py-3 text-center text-sm font-semibold text-accent">
            {uploading ? 'Envoi en cours…' : preview ? 'Changer l’image' : 'Choisir une image'}
          </span>
          {!preview && <span className="block pb-3 text-center text-xs text-ink-2">PNG, JPG ou WEBP · 5 Mo maximum</span>}
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-3 border-l-2 border-accent pl-3 text-sm text-accent">{error}</p>
      )}
    </div>
  );
};

export default ImageUpload;
