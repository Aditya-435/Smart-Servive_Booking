import { AlertTriangle, Loader2 } from 'lucide-react';
import Modal from './Modal';
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  tone = 'danger',
  loading = false
}) {
  return <Modal open={open} onClose={loading ? undefined : onClose} title={title} size="sm" footer={<div className="flex justify-end gap-2">
          <button className="btn btn-ghost" onClick={onClose} disabled={loading}>
            Keep it
          </button>
          <button className={`btn ${tone === 'danger' ? 'bg-rose-500 text-white hover:bg-rose-400' : 'btn-primary'}`} onClick={onConfirm} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>}>
      <div className="flex gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-300">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{message}</p>
      </div>
    </Modal>;
}
