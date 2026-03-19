export default function FormField({ label, children, hint }) {
  return (
    <div className="field">
      {label ? <label>{label}</label> : null}
      {children}
      {hint ? <div className="hint" style={{ marginTop: 6 }}>{hint}</div> : null}
    </div>
  )
}

