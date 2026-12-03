type Props = {
    name: string;
    count: number;
    onAddToCart: () => void;
}

export function VendingItem({ name, count, onAddToCart }: Props) {

    const isOutOfStock = count <= 0;

    return (
        <div>
            <button onClick={onAddToCart}>{count}x {name}</button>
            {isOutOfStock && <div style={{color: 'red'}}>Out of stock</div>}
        </div>
    );
}
