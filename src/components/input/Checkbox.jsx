export function Checkbox({checked,onChange}){
    return <div className="flex gap-1">
        <input 
            type="checkbox"
            checked={checked}
            onChange={(e)=>onChange(e.target.checked)}
            id="check"/>
        <label htmlFor="check">Only show products in stock</label>
    </div>
}