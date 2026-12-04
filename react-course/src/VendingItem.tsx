import type { Item } from "./types";

type Props = {
    item: Item;
    onAddToCart: () => void;
}

export function VendingItem({ item, onAddToCart }: Props) {

    const isOutOfStock = item.count <= 0;

    return (
        <div>
            <button onClick={onAddToCart}>{item.count}x {item.name} ({item.price},-)</button>
            {isOutOfStock && <div style={{color: 'red'}}>Out of stock</div>}
        </div>
    );
}
