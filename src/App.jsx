import { useState } from 'react'
import './App.css'

function App() {
  const [weight, setWeight] = useState(1)
  const pricePerKg = 5000

  const totalPrice = weight * pricePerKg

  const handleOrder = () => {
    const message = `Halo Laundry Kiloan Ratu, saya ingin pesan layanan laundry:\n\n Berat: ${weight} kg\n Total: Rp ${totalPrice.toLocaleString('id-ID')}\n\nMohon info jadwal pickup.`
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🧺 Laundry Kiloan Ratu</h1>
        <p>Jl. Pajajaran Raya, Tanah Sareal, Bogor</p>
        <p>Buka: 07.00 - 21.00</p>
      </header>

      <main className="main">
        <section className="calculator">
          <h2>Kalkulator Harga</h2>
          <div className="weight-control">
            <button onClick={() => setWeight(Math.max(1, weight - 1))}>-</button>
            <span className="weight">{weight} kg</span>
            <button onClick={() => setWeight(weight + 1)}>+</button>
          </div>
          <div className="price">
            <span>Harga per kg: Rp {pricePerKg.toLocaleString('id-ID')}</span>
            <span className="total">Total: Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
          <button className="order-btn" onClick={handleOrder}>
            Pesan via WhatsApp
          </button>
        </section>

        <section className="services">
          <h2>Layanan Kami</h2>
          <div className="service-list">
            <div className="service">
              <h3>Cuci Kiloan</h3>
              <p>Rp 5.000/kg</p>
            </div>
            <div className="service">
              <h3>Cuci Kering</h3>
              <p>Rp 4.000/kg</p>
            </div>
            <div className="service">
              <h3>Setrika</h3>
              <p>Rp 3.000/kg</p>
            </div>
            <div className="service">
              <h3>Cuci + Setrika</h3>
              <p>Rp 7.000/kg</p>
            </div>
          </div>
        </section>

        <section className="contact">
          <h2>Hubungi Kami</h2>
          <p>📞 0812-3456-7890</p>
          <p>📍 Jl. Pajajaran Raya, Tanah Sareal, Bogor</p>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Laundry Kiloan Ratu | Dibuat oleh Claw 🚀</p>
      </footer>
    </div>
  )
}

export default App
