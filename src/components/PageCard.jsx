export default function PageCard({ title, children, extra }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.92)',
        borderRadius: 24,
        boxShadow: '0 12px 36px rgba(92,51,23,0.08)',
        padding: 24,
        marginBottom: 20,
        border: '1px solid rgba(255,255,255,0.6)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
        <h2 style={{ margin: 0, color: '#5c3317' }}>{title}</h2>
        {extra}
      </div>
      {children}
    </div>
  )
}
