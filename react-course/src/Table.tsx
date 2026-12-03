
type Props = {
    pole: number[]
}

export function Table(props: Props) {
    console.log('vstup', props.pole);
    return <table border={1}>
        <tr>
            {props.pole.map(item => <td> {item} </td>)}
        </tr>
    </table>
}
