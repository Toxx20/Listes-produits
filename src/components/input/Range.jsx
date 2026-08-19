/**
 * 
 * @param {Number} value 
 * @param {Number} step
 * @param {Number} min 
 * @param {Number} max 
 * @param {Function} onChange   
 * @returns 
 */
export function Range({value,step,min,max,onChange}){
    return <div>
    <input 
            id="range"
            type="range"
            min={min}
            max={max}
            step={step}
            onChange={(e)=>{onChange(e.target.value)}}/>
    <p id="text-range"> Trouver des produits moins de : <output>
        <span className="text-blue-700">{value}</span>$</output></p>
            </div> 

}