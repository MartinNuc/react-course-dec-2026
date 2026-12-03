import { VendingItem } from "./VendingItem";

export function VendingMachine() {
  const items = [
	'Tatranka',
    'Fidorka',
	'Mars'
  ];
  
  return (
    <div>
        {items.map(item => <VendingItem name={item} />)}    
    </div>
  )
}

