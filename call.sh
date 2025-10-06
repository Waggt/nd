curl -X POST http://localhost:3000/webhook-pedidos \
-H "Content-Type: application/json" \
-d '{
  "evento": "pedido_creado",
  "timestamp": "2025-10-05T21:30:00Z",
  "datos": {
    "id": "PEDIDO-12345",
    "cliente": "Juan Pérez",
    "producto": "Audífonos Inalámbricos",
    "cantidad": 1,
    "total": 75.50
  }
}'
