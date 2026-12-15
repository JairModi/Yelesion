// VIEW
// Wrapper for one product card. When the product has an `href` (its GitHub
// repo), the whole card becomes a link that opens in a new tab; otherwise
// it renders as a plain, non-clickable card.

export function ProductCard({ product, children }) {
  if (!product.href) {
    return <article className="product-card">{children}</article>;
  }

  return (
    <a
      className="product-card product-card--link"
      href={product.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${product.name} on GitHub (opens in a new tab)`}
    >
      {children}
      <span className="product-link" aria-hidden="true">
        View on GitHub <b>↗</b>
      </span>
    </a>
  );
}
