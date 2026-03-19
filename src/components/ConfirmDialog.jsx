import { useEffect } from 'react'

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmText = 'تأكيد',
  cancelText = 'إلغاء',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return

    function onKeyDown(e) {
      if (e.key === 'Escape') onCancel()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'حوار تأكيد'}
      onMouseDown={(e) => {
        // Close only when clicking the backdrop (not inside the modal).
        if (e.target === e.currentTarget) onCancel()
      }}
    >
      <div className="modal">
        {title ? <h3 className="modal-title">{title}</h3> : null}
        {description ? <p className="modal-description">{description}</p> : null}

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            {cancelText}
          </button>
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

