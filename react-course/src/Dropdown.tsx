import { useState } from "react";

type Props = {
    label: string;
    children: React.ReactNode
}

export function Dropdown(props: Props) {
    const [isExpanded, setIsExpanded] = useState(false);

    function toggle() {
        setIsExpanded(!isExpanded);
    }

    return <div style={{position: 'static'}}>
        <button onClick={toggle}>{props.label}</button>
        {isExpanded && <div style={{ position: 'absolute', border: '1px solid black'}}>
            {props.children}
        </div>}
    </div>
}