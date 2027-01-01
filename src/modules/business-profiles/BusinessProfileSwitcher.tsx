import { useState, type ChangeEvent } from 'react';
import { Building2, Check, Plus, Trash2, Upload, X, Pencil } from 'lucide-react';
import type { BusinessProfile } from '@/shared/contracts';
import { LogoCropModal } from '@/modules/photo-cropper/LogoCropModal';

interface BusinessProfileSwitcherProps {
  isOpen: boolean;
  profiles: BusinessProfile[];
  activeProfileId: string;
  onSelect: (profile: BusinessProfile) => void;
  onSave: (profile: BusinessProfile) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onClose: () => void;
}

const EMPTY_FORM: BusinessProfile = {
  id: '',
  name: '',
  address: '',
  phone: '',
  email: '',
  gst: '',
  logoDataUrl: null,
  showLogoByDefault: true,
  isDefaultProfile: false,
  updatedAt: 0,
};

export function BusinessProfileSwitcher({
  isOpen,
  profiles,
  activeProfileId,
  onSelect,
  onSave,
  onDelete,
  onClose,
}: BusinessProfileSwitcherProps) {
  const [editing, setEditing] = useState<BusinessProfile | null>(null);
  const [logoCropSrc, setLogoCropSrc] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoCropSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = async () => {
    if (!editing || !editing.name.trim()) return;
    await onSave({
      ...editing,
      id: editing.id || `profile-${Date.now()}`,
      name: editing.name.trim(),
      updatedAt: Date.now(),
    });
    setEditing(null);
  };

  return (
    <div
      className="animate-panel-in border-b px-4 py-4 sm:px-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
      role="region"
      aria-label="Business Profile Switcher"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
            <h2 className="font-display text-xl font-bold">Business Profile Switcher</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close business switcher"
            className="flex h-11 w-11 items-center justify-center rounded-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {profiles.map((profile) => {
            const active = profile.id === activeProfileId;
            return (
              <div
                key={profile.id}
                className="flex min-w-[230px] shrink-0 flex-col justify-between rounded-xl border p-3.5 transition-transform"
                style={{
                  backgroundColor: active ? 'var(--bg-surface-subtle)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-gold)' : 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelect(profile);
                    onClose();
                  }}
                  className="flex items-start gap-3 text-left"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                  >
                    {profile.logoDataUrl ? (
                      <img
                        src={profile.logoDataUrl}
                        alt={profile.name}
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <Building2 className="h-5 w-5" strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{profile.name}</p>
                    <p className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                      {profile.phone || 'No phone'}
                    </p>
                    {active && (
                      <span
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: 'var(--status-success)' }}
                      >
                        <Check className="h-3 w-3" strokeWidth={2} /> Active
                      </span>
                    )}
                  </div>
                </button>

                <div className="mt-3 flex items-center justify-end gap-1.5 border-t pt-2" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setEditing({ ...profile })}
                    className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} /> Edit
                  </button>
                  {profiles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDelete(profile.id)}
                      aria-label={`Delete ${profile.name}`}
                      className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-xs font-medium"
                      style={{ color: 'var(--status-danger)' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => setEditing({ ...EMPTY_FORM })}
            className="flex min-w-[160px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-sm font-medium transition-colors"
            style={{
              borderColor: 'var(--accent-gold)',
              color: 'var(--text-primary)',
            }}
          >
            <Plus className="h-5 w-5" strokeWidth={1.5} style={{ color: 'var(--accent-gold)' }} />
            <span>Add Business</span>
          </button>
        </div>

        {editing && (
          <div
            className="mt-4 rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">
                {editing.id ? 'Edit Business Profile' : 'New Business Profile'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-xs font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="block text-xs font-medium">
                Business Name *
                <input
                  className="input-snj mt-1"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value.toUpperCase() })}
                  placeholder="SHREE NARAYAN JEWELLERS"
                />
              </label>
              <label className="block text-xs font-medium">
                Phone
                <input
                  className="input-snj mt-1"
                  value={editing.phone}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                  placeholder="8335098314"
                />
              </label>
              <label className="block text-xs font-medium">
                Address
                <input
                  className="input-snj mt-1"
                  value={editing.address}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value.toUpperCase() })}
                  placeholder="STREET, CITY"
                />
              </label>
              <label className="block text-xs font-medium">
                Email (Optional)
                <input
                  className="input-snj mt-1"
                  value={editing.email ?? ''}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                  placeholder="shop@example.com"
                />
              </label>
              <label className="block text-xs font-medium">
                GST (Optional)
                <input
                  className="input-snj mt-1"
                  value={editing.gst ?? ''}
                  onChange={(e) => setEditing({ ...editing, gst: e.target.value.toUpperCase() })}
                  placeholder="19ABCDE1234F1Z5"
                />
              </label>
              <div className="flex flex-col justify-end gap-2">
                <span className="text-xs font-medium">Business Logo</span>
                <div className="flex items-center gap-3">
                  {/* Circular Gold Ring Logo Preview (Click to Upload / Crop) */}
                  <label
                    className="relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 transition-transform hover:scale-105"
                    style={{
                      borderColor: 'var(--accent-gold)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                    title="Click to upload and crop logo in circle"
                  >
                    {editing.logoDataUrl ? (
                      <img
                        src={editing.logoDataUrl}
                        alt="Selected business logo"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="px-1 text-center text-[9px] font-semibold leading-tight" style={{ color: 'var(--text-muted)' }}>
                        Click to Upload
                      </span>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                  </label>

                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    <label className="btn-ghost-snj inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-3 text-xs">
                      <Upload className="h-4 w-4" strokeWidth={1.5} />
                      <span>{editing.logoDataUrl ? 'Change Logo' : 'Upload Logo'}</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                    </label>
                    {editing.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setLogoCropSrc(editing.logoDataUrl)}
                        className="btn-ghost-snj px-3 text-xs"
                      >
                        Crop
                      </button>
                    )}
                    {editing.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setEditing({ ...editing, logoDataUrl: null })}
                        className="btn-ghost-snj px-3 text-xs"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="btn-ghost-snj px-4 text-sm">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!editing.name.trim()}
                className="btn-primary-snj px-5 text-sm"
              >
                Save Profile
              </button>
            </div>
          </div>
        )}
      </div>

      <LogoCropModal
        isOpen={Boolean(logoCropSrc)}
        imageSrc={logoCropSrc ?? ''}
        onCancel={() => setLogoCropSrc(null)}
        onApply={(croppedPngDataUrl) => {
          if (editing) {
            setEditing({ ...editing, logoDataUrl: croppedPngDataUrl });
          }
          setLogoCropSrc(null);
        }}
      />
    </div>
  );
}
