import ItemCard from "./ItemCard";

const ItemList = ({ items }) => (
  <div className="grid">
    {items.map((it, i) => (
      <ItemCard key={it.id} item={it} index={i} />
    ))}
  </div>
);

export default ItemList;
