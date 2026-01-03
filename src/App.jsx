import { useState } from 'react'
import products from './products'
import './index.css'

function App() {
  const [money, setMoney] = useState(100000000000);
  const [basket, setBasket] = useState([]);

  // SATIN ALMA
  const buyItem = (product) => {
    if (money >= product.price) {
      const checkBasket = basket.find(item => item.id === product.id);
      if (checkBasket) {
        checkBasket.count += 1;
        setBasket([...basket]);
      } else {
        setBasket([...basket, { ...product, count: 1 }]);
      }
      setMoney(money - product.price);
    }
  };

  // SATMA
  const sellItem = (product) => {
    const currentItem = basket.find(item => item.id === product.id);
    if (currentItem && currentItem.count > 0) {
      currentItem.count -= 1;
      setBasket([...basket]);
      setMoney(money + product.price);
    }
  };

  return (
    <div className="container">
      {/* BAŞLIK */}
      <div className="header">
        <h1>Patika Fun: Spend Bill Gates' Money</h1>
      </div>

      {/* PARA ÇUBUĞU */}
      <div className="money-bar">
        ${money.toLocaleString()}
      </div>

      {/* ÜRÜNLER GRİD */}
      <div className="grid">
        {products.map(product => {
          const basketItem = basket.find(item => item.id === product.id);
          const count = basketItem ? basketItem.count : 0;

          return (
            <div key={product.id} className="card">
              <img src={`/images/${product.image}`} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">${product.price.toLocaleString()}</p>
              
              <div className="controls">
                <button 
                  className="btn-sell" 
                  disabled={count === 0} 
                  onClick={() => sellItem(product)}>Sell</button>
                
                <span className="amount">{count}</span>
                
                <button 
                  className="btn-buy" 
                  disabled={money < product.price} 
                  onClick={() => buyItem(product)}>Buy</button>
              </div>
            </div>
          )
        })}
      </div>

      {/* FATURA (RECEIPT) KISMI */}
      {basket.length > 0 && (
        <div className="receipt">
          <h2>Your Receipt</h2>
          {basket.map(item => (
            item.count > 0 && (
              <div key={item.id} className="receipt-item">
                <div className="receipt-name">{item.name}</div>
                <div className="receipt-count">x{item.count}</div>
                <div className="receipt-total">${(item.price * item.count).toLocaleString()}</div>
              </div>
            )
          ))}
          <div className="receipt-divider"></div>
          <div className="total-spent">
            <span>TOTAL SPENT</span>
            <span>${(100000000000 - money).toLocaleString()}</span>
          </div>
        </div>
      )}
      
    </div>
  )
}

export default App