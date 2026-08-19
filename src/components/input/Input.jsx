export function Input({value,onChange}){
    return <input 
    type="text"
    placeholder="Search..."
    className="p-1 border rounded-sm bg-gray-200"
    value={value}
    onChange={(e)=>onChange(e.target.value)} />
}