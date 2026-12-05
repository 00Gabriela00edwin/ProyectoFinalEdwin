import ItemCard from "./ItemCard";

const ItemList = ({ items }) => (
  <div className="grid">
    {items.map((it) => (
      <ItemCard key={it.id} item={it} />
    ))}
  </div>
);

export default ItemList;
