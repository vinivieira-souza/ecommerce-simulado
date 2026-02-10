import { useEffect, useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export function IntegrationTest() {
  const [products, setProducts] = useState<Product[]>([]);
  const API_URL = 'http://localhost:3000/products';
  const IMAGE_BASE_URL = 'http://localhost:3000/uploads';

  // 1. Teste de Leitura (GET)
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>🛒 Teste de Integração: Produtos</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            {/* Aqui testamos se o servidor de arquivos estáticos está OK */}
            <img 
              src={`${IMAGE_BASE_URL}/${product.image}`} 
              alt={product.name} 
              style={{ width: '100%', height: '150px', objectFit: 'cover' }} 
            />
            <h3>{product.name}</h3>
            <p>R$ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}