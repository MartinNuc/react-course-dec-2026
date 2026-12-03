import { useState } from "react";
import { VendingItem } from "./VendingItem";

type Item = {
    id: string;
    name: string;
    count: number;
}

export function VendingMachine() {
    const [items, setItems] = useState<Item[]>([
        { id: 'fsehlifhjf', name: 'Tatranka', count: 5 },
        { id: 'rh9rh2iofo', name: 'Fidorka', count: 5 },
        { id: 't893h4fiou', name: 'Mars', count: 5 }
    ]);

    function handleAddToCart(addedId: string) {
        const noveItems = items.map(item => {
            
            const isOutOfStock = item.count <= 0;
            const isItemToDecrement = item.id === addedId;

            if (isItemToDecrement && !isOutOfStock) {
                return {...item, count: item.count - 1};
            } else {
                return item;
            }
        });

        setItems(noveItems);
    }

    return (
        <div>
            {items.map(item => <VendingItem 
                                    key={item.id}
                                    name={item.name}
                                    count={item.count}
                                    onAddToCart={() => handleAddToCart(item.id)}
                                />)}
        </div>
    )
}

