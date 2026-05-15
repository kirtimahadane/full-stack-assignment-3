
interface DividerProps{
    hrColor:string
}

export function Divider({hrColor="border-amber-700"}:DividerProps){
    
    return  <hr className={`${hrColor} mb-4`} />
        
}