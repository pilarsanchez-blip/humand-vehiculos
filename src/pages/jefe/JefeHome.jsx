import { useNavigate } from 'react-router-dom'
import { useUsuario } from '../../hooks/useUsuario'
import { PageHeader } from '../../components/UI'
import styles from './Jefe.module.css'

export function JefeHome() {
  const usuario  = useUsuario()
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <PageHeader
        title={`Hola, ${usuario.nombre.split(' ')[0]}`}
        subtitle="¿Qué querés hacer hoy?"
      />
      <div className={styles.content}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
          <button
            onClick={() => navigate('/jefe/solicitudes')}
            style={{
              background: 'white',
              border: '1.5px solid var(--border)',
              borderRadius: 16,
              padding: '24px 20px',
              textAlign: 'left',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: 'var(--bp800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, flexShrink: 0,
            }}>
              📋
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-default)' }}>
                Solicitudes de mi equipo
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-lighter)' }}>
                Revisá y aprobá las solicitudes pendientes
              </p>
            </div>
          </button>

          <button
            onClick={() => navigate('/solicitud')}
            style={{
              background: 'white',
              border: '1.5px solid var(--border)',
              borderRadius: 16,
              padding: '24px 20px',
              textAlign: 'left',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: '#10b981',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, flexShrink: 0,
            }}>
              🚗
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-default)' }}>
                Solicitar un vehículo
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-lighter)' }}>
                Hacé una solicitud para vos mismo
              </p>
            </div>
          </button>

          <button
            onClick={() => navigate('/mis-solicitudes')}
            style={{
              background: 'white',
              border: '1.5px solid var(--border)',
              borderRadius: 16,
              padding: '24px 20px',
              textAlign: 'left',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: '#6366f1',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, flexShrink: 0,
            }}>
              📁
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-default)' }}>
                Mis solicitudes
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-lighter)' }}>
                Historial de tus propias solicitudes
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
