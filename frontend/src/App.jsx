import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [dashboard, setDashboard] = useState({});
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);

  const [product, setProduct] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
  });

  const [customer, setCustomer] = useState({
    full_name: "",
    email: "",
    phone: "",
  });

  const [order, setOrder] = useState({
    customer_id: "",
    product_id: "",
    quantity: "",
  });

  const loadData = async () => {
    const d = await axios.get(`${API_URL}/dashboard`);
    const p = await axios.get(`${API_URL}/products`);
    const c = await axios.get(`${API_URL}/customers`);
    const o = await axios.get(`${API_URL}/orders`);

    setDashboard(d.data);
    setProducts(p.data);
    setCustomers(c.data);
    setOrders(o.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/products`, {
      ...product,
      price: Number(product.price),
      quantity: Number(product.quantity),
    });
    setProduct({ name: "", sku: "", price: "", quantity: "" });
    loadData();
  };

  const addCustomer = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/customers`, customer);
    setCustomer({ full_name: "", email: "", phone: "" });
    loadData();
  };

  const addOrder = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/orders`, {
      customer_id: Number(order.customer_id),
      product_id: Number(order.product_id),
      quantity: Number(order.quantity),
    });
    setOrder({ customer_id: "", product_id: "", quantity: "" });
    loadData();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`${API_URL}/products/${id}`);
    loadData();
  };

  const deleteCustomer = async (id) => {
    await axios.delete(`${API_URL}/customers/${id}`);
    loadData();
  };

  const deleteOrder = async (id) => {
    await axios.delete(`${API_URL}/orders/${id}`);
    loadData();
  };

  return (
    <div className="container">
      <h1>Inventory & Order Management System</h1>

      <div className="dashboard">
        <div>Total Products: {dashboard.total_products}</div>
        <div>Total Customers: {dashboard.total_customers}</div>
        <div>Total Orders: {dashboard.total_orders}</div>
        <div>Low Stock: {dashboard.low_stock_products}</div>
      </div>

      <section>
        <h2>Add Product</h2>
        <form onSubmit={addProduct}>
          <input placeholder="Product Name" value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} required />
          <input placeholder="SKU" value={product.sku} onChange={(e) => setProduct({ ...product, sku: e.target.value })} required />
          <input placeholder="Price" type="number" value={product.price} onChange={(e) => setProduct({ ...product, price: e.target.value })} required />
          <input placeholder="Quantity" type="number" value={product.quantity} onChange={(e) => setProduct({ ...product, quantity: e.target.value })} required />
          <button>Add Product</button>
        </form>

        <h3>Products</h3>
        {products.map((p) => (
          <div className="card" key={p.id}>
            {p.name} | SKU: {p.sku} | Price: ₹{p.price} | Stock: {p.quantity}
            <button onClick={() => deleteProduct(p.id)}>Delete</button>
          </div>
        ))}
      </section>

      <section>
        <h2>Add Customer</h2>
        <form onSubmit={addCustomer}>
          <input placeholder="Full Name" value={customer.full_name} onChange={(e) => setCustomer({ ...customer, full_name: e.target.value })} required />
          <input placeholder="Email" type="email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} required />
          <input placeholder="Phone" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} required />
          <button>Add Customer</button>
        </form>

        <h3>Customers</h3>
        {customers.map((c) => (
          <div className="card" key={c.id}>
            {c.full_name} | {c.email} | {c.phone}
            <button onClick={() => deleteCustomer(c.id)}>Delete</button>
          </div>
        ))}
      </section>

      <section>
        <h2>Create Order</h2>
        <form onSubmit={addOrder}>
          <input placeholder="Customer ID" type="number" value={order.customer_id} onChange={(e) => setOrder({ ...order, customer_id: e.target.value })} required />
          <input placeholder="Product ID" type="number" value={order.product_id} onChange={(e) => setOrder({ ...order, product_id: e.target.value })} required />
          <input placeholder="Quantity" type="number" value={order.quantity} onChange={(e) => setOrder({ ...order, quantity: e.target.value })} required />
          <button>Create Order</button>
        </form>

        <h3>Orders</h3>
        {orders.map((o) => (
          <div className="card" key={o.id}>
            Order #{o.id} | Customer ID: {o.customer_id} | Product ID: {o.product_id} | Qty: {o.quantity} | Total: ₹{o.total_amount}
            <button onClick={() => deleteOrder(o.id)}>Delete</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;