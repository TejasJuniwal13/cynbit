
import Link from "next/link";

const products = [
  {
    number: "01",
    name: "Cynbit Studio",
    category: "DIGITAL ENGINEERING",
    description:
      "A digital product experience built to bring technology, creativity, and business workflows together.",
    symbol: "C",
    visualClass: "product-visual-studio",
  },
  {
    number: "02",
    name: "TenantEase",
    category: "PROPERTY TECHNOLOGY",
    description:
      "A technology-driven approach to simplifying property and tenant management experiences.",
    symbol: "T",
    visualClass: "product-visual-tenantease",
  },
  {
    number: "03",
    name: "Revio",
    category: "DIGITAL PLATFORM",
    description:
      "A product concept focused on creating smoother, more connected digital experiences.",
    symbol: "R",
    visualClass: "product-visual-revio",
  },
];

export default function ProductsShowcase() {
  return (
    <section className="work-products-section">
      <div className="work-products-container">
        <div className="work-products-heading">
          <div>
            <div className="work-products-eyebrow">
              <span />
              BEYOND CLIENT PROJECTS / OUR PRODUCTS
            </div>

            <h2>
              Ideas that become
              <br />
              <span>products.</span>
            </h2>

            <p>
              We don't just build for businesses. We also create
              digital products that address real-world challenges
              through thoughtful engineering.
            </p>
          </div>

          <Link
            href="/products"
            className="work-products-view-all"
          >
            Explore product suite <span>↗</span>
          </Link>
        </div>

        <div className="work-products-grid">
          {products.map((product) => (
            <article
              className="work-product-card"
              key={product.name}
            >
              <div
                className={`work-product-visual ${product.visualClass}`}
              >
                <div className="work-product-visual-grid" />

                <span className="work-product-number">
                  PRODUCT / {product.number}
                </span>

                <div className="work-product-symbol">
                  {product.symbol}
                </div>

                <span className="work-product-visual-caption">
                  CYNBIT PRODUCT ECOSYSTEM
                </span>
              </div>

              <div className="work-product-content">
                <span className="work-product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <Link
                  href="/products"
                  className="work-product-link"
                >
                  DISCOVER PRODUCT <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
