export default function AuthLayout({ title, children }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5e6ca 0%, #f8f4ee 40%, #e8d5b7 100%)',
        padding: 20,
      }}
    >
      <div
        style={{
          width: 440,
          background: 'rgba(255,255,255,0.94)',
          borderRadius: 28,
          boxShadow: '0 18px 42px rgba(92,51,23,0.14)',
          padding: 32,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ marginBottom: 8, color: '#5c3317' }}>{title}</h1>
          <p style={{ color: '#8c6b4f' }}>中国古典文学朝代预测平台</p>
        </div>
        {children}
      </div>
    </div>
  )
}
