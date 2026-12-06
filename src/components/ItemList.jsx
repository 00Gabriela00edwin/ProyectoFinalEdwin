import ItemCard from "./ItemCard";

const ItemList = ({ items, gridRef }) => (
  <div className="grid" ref={gridRef}>
    {items.map((it, i) => (
      <ItemCard key={it.id} item={it} index={i} />
    ))}
  </div>
);

export default ItemList;
