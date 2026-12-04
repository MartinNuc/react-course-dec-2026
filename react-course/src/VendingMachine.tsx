import { useState } from "react";
import { VendingItem } from "./VendingItem";
import type { Item } from "./types";
import { Dropdown } from "./Dropdown";

export function VendingMachine() {
    const [items, setItems] = useState<Item[]>([
        { id: 'fsehlifhjf', name: 'Tatranka', count: 5, price: 21 },
        { id: 'rh9rh2iofo', name: 'Fidorka', count: 5, price: 15 },
        { id: 't893h4fiou', name: 'Mars', count: 5, price: 25 }
    ]);
    const [cart, setCart] = useState<Item[]>([]);
    const [wallet, setWallet] = useState(0);

    function handleAddToCart(addedItem: Item) {
        const noveItems = items.map(item => {
            
            const isOutOfStock = item.count <= 0;
            const isItemToDecrement = item.id === addedItem.id;

            if (isItemToDecrement && !isOutOfStock) {
                return {...item, count: item.count - 1};
            } else {
                return item;
            }
        });

        setItems(noveItems);
        setCart([...cart, addedItem]);
    }

    function addCoins(coins: number) {
        setWallet(wallet + coins);
    }

    const total = cart.map(item => item.price).reduce((acc, curr) => acc + curr, 0);

    return (
        <div>
            Penize: {wallet}
            <Dropdown label="Insert coins">
                <button onClick={() => addCoins(10)}>+ 10 coins</button>
                <button onClick={() => addCoins(20)}>+ 20 coins</button>
                <button onClick={() => addCoins(30)}>+ 30 coins</button>
            </Dropdown>
            <div>Kosik:</div>
            <ul>
                {cart.map(item => <li>{item.name}</li>)}
            </ul>
            Total: {total}
            {items.map(item => <VendingItem 
                                    key={item.id}
                                    item={item}
                                    onAddToCart={() => handleAddToCart(item)}
                                />)}
        </div>
    )
}

