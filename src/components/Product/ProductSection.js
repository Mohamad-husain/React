import "./Product.css";

export default function ProductSection({ title, items, singleColumn }) {
    return (
        <section className={`arz-section ${singleColumn ? "one-column" : ""}`} dir="rtl">
            <h2 className="arz-title">{title}</h2>

            <div className="arz-grid">
                {items.map((item, idx) => (
                    <div key={idx} className="arz-item">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="arz-product-img"
                        />
                        <p className="arz-product-name">{item.name}</p>
                        {item.sub && <p className="arz-product-sub">{item.sub}</p>}
                    </div>
                ))}
            </div>
        </section>
    );
}
