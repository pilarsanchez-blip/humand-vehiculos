import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, clearSession } from '../lib/humandAuth'
import styles from './UI.module.css'


export function Btn({ children, variant = 'primary', onClick, disabled, full }) {
  return (
    <button
      className={[styles.btn, styles[variant], full ? styles.full : ''].join(' ')}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export function Field({ label, hint, children }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label}>{label}</label>}
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  )
}

export function Input({ value, onChange, placeholder, type = 'text', readOnly, auto }) {
  return (
    <input
      className={[styles.input, auto ? styles.inputAuto : ''].join(' ')}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      readOnly={readOnly}
    />
  )
}

export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      className={styles.textarea}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
    />
  )
}

export function AutoBadge() {
  return <span className={styles.autoBadge}>Auto</span>
}

export function StatusBadge({ estado }) {
  const map = {
  PENDIENTE:        { label: 'Pendiente',        cls: styles.badgePending },
  APROBADO:         { label: 'Aprobado',         cls: styles.badgeOk },
  RECHAZADO:        { label: 'Rechazado',        cls: styles.badgeNo },
  EN_VIAJE:         { label: 'En viaje',         cls: styles.badgeTransit },
  COMPLETAR_DATOS:  { label: 'Completar datos',  cls: styles.badgePending },
  CERRADO:          { label: 'Cerrado',          cls: styles.badgeClosed },
}
  const { label, cls } = map[estado] ?? { label: estado, cls: '' }
  return <span className={[styles.badge, cls].join(' ')}>{label}</span>
}

export function Card({ children, className }) {
  return <div className={[styles.card, className].join(' ')}>{children}</div>
}

export function SummaryRow({ label, value, highlight }) {
  return (
    <div className={styles.summaryRow}>
      <span className={styles.summaryKey}>{label}</span>
      <span className={[styles.summaryVal, highlight ? styles.summaryHighlight : ''].join(' ')}>{value}</span>
    </div>
  )
}

export function SummaryCard({ children }) {
  return <div className={styles.summaryCard}>{children}</div>
}

export function Banner({ type = 'ok', icon, children }) {
  const cls = { ok: styles.bannerOk, error: styles.bannerError, warn: styles.bannerWarn, info: styles.bannerInfo }
  return (
    <div className={[styles.banner, cls[type]].join(' ')}>
      {icon && <span className={styles.bannerIcon}>{icon}</span>}
      <span>{children}</span>
    </div>
  )
}

export function Spinner() {
  return <div className={styles.spinner} />
}

function HamburgerMenu() {
  const session  = getSession()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  if (!session) return null

  const esAdmin = session.esAdmin && !window.location.pathname.startsWith('/admin')

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: 36, height: 36, background: 'rgba(255,255,255,0.15)',
          border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: 8,
          cursor: 'pointer', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 4, flexShrink: 0,
        }}
        aria-label="Menú"
      >
        <span style={{ display: 'block', width: 16, height: 2, background: 'white', borderRadius: 2 }} />
        <span style={{ display: 'block', width: 16, height: 2, background: 'white', borderRadius: 2 }} />
        <span style={{ display: 'block', width: 16, height: 2, background: 'white', borderRadius: 2 }} />
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 100 }} />
          <div style={{
            position: 'absolute', top: 44, right: 0, zIndex: 101,
            background: 'white', border: '1.5px solid #e0e0e8',
            borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            overflow: 'hidden', minWidth: 190,
          }}>
            <div style={{ padding: '10px 16px', borderBottom: '1px solid #e0e0e8' }}>
              <p style={{ margin: 0, fontSize: 11, color: '#636271' }}>Sesión iniciada como</p>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#303036' }}>{session.nombre}</p>
            </div>
            {esAdmin && (
              <button onClick={() => { setOpen(false); navigate('/admin') }} style={{
                width: '100%', padding: '12px 16px', textAlign: 'left',
                background: 'none', border: 'none', borderBottom: '1px solid #e0e0e8',
                fontSize: 14, fontWeight: 500, color: '#303036', cursor: 'pointer',
              }}>
                ⚙️ Panel Admin
              </button>
            )}
            <button onClick={() => { clearSession(); window.location.href = '/login' }} style={{
              width: '100%', padding: '12px 16px', textAlign: 'left',
              background: 'none', border: 'none',
              fontSize: 14, fontWeight: 500, color: '#ef4444', cursor: 'pointer',
            }}>
              Cerrar sesión
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export function PageHeader({ back, onBack, title, subtitle, action }) {
  return (
    <div className={styles.pageHeader}>
      {back && <button className={styles.backBtn} onClick={onBack}>← {back}</button>}
      <div className={styles.pageHeaderRow}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 className={styles.pageTitle}>{title}</h1>
          {subtitle && <p className={styles.pageSubtitle}>{subtitle}</p>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {action && <div>{action}</div>}
          <HamburgerMenu />
        </div>
      </div>
    </div>
  )
}
