import React from "react";

export default function Products() {
  return (
    <div className="page">
      <h1 className="title">Our Products</h1>
      <p className="subtitle">Some sample products for demo purposes.</p>
      <div className="card-grid">
        <div className="card">
          <img
            src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/13-laptop-platinum-right-render-fy25:VP5-1596x1080?fmt=png-alpha"
            width={300}
            alt="Laptop"
          />
          <h3>Laptop Pro</h3>
          <p>A powerful laptop for developers and creators.</p>
        </div>
        <div className="card">
          <img
            src="https://media.istockphoto.com/id/1255703482/photo/apple-macbook-pro-15-retina-on-table.jpg?s=612x612&w=0&k=20&c=k0TP48qdo5p0iB3304HuKW0Uad8D-yiEGkns8X9rTzU="
            width={300}
            alt="Phone"
          />
          <h3>Smartphone X</h3>
          <p>Stay connected with the latest smartphone technology.</p>
        </div>
        <div className="card">
          <img
            src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-select-202409-midnight_FMT_WHH?wid=890&hei=890&fmt=jpeg&qlt=90&.v=1724927451044"
            width={300}
            alt="Headphones"
          />
          <h3>Wireless Headphones</h3>
          <p>Immersive sound experience without the wires.</p>
        </div>
      </div>
    </div>
  );
}
