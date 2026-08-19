export function ProductName({product}){
    const style = "text-red-400"
    const v = (product.stocked)?"py-2":`py-2 ${style}`
    return <tr className="border-y">
        <td className={v}>{product.name} </td>
        <td>{product.price} </td>
    </tr>
}