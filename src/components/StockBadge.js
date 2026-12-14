function StockBadge(props) {
  if (props.stock) {
    return <span className="badge">En stock</span>;
  }
  return <span className="badge badge-rupture">Rupture</span>;
}

export default StockBadge;
