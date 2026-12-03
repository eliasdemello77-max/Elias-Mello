export default function Frota() {
  const veiculos = [
    { tipo: "Bitruck", quantidade: 4, emoji: "🚛" },
    { tipo: "Carretas", quantidade: 2, emoji: "🚚" },
    { tipo: "Caminhão", quantidade: 1, emoji: "🚛" },
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b1120",
      color: "#fff",
      padding: "24px",
      fontFamily: "Arial"
    }}>
      <h1>🚛 Gestão da Frota</h1>

      <p>Brandt Transportes</p>

      <h2>Resumo da Frota</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "12px"
      }} onClick={() => window.location.href = "/frota/cadastro"}>
        {veiculos.map((v) => (
          <div key={v.tipo} style={{
            background: "#172235",
            padding: "20px",
            borderRadius: "12px"
          }} onClick={() => window.location.href = "/frota/cadastro"}>
            <h2>{v.emoji}</h2>
            <h3>{v.quantidade}</h3>
            <p>{v.tipo}</p>
          </div>
        ))}
      </div>

      <div style={{
        background: "#172235",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px"
      }} onClick={() => window.location.href = "/frota/cadastro"}>
        <h2>Total de veículos</h2>
        <h1>7</h1>
      </div>

      <button style={{
        width: "100%",
        padding: "16px",
        marginTop: "24px",
        background: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        fontSize: "16px"
      }} onClick={() => window.location.href = "/frota/cadastro"}>
        + Cadastrar veículo
      </button>
    </main>
  );
          }

