import './App.css'

function App() {
  return (
    <main className="contenedor">
      <h1>Plaza 9 de Julio - Salta</h1>
      <div className="mapa">
        <iframe
          title="Plaza 9 de Julio, Salta"
          src="https://maps.google.com/maps?q=-24.78915,-65.41024&z=16&output=embed"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </main>
  )
}

export default App
