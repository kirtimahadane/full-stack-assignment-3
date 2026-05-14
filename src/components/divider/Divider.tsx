interface DividerProps{
    hrColor:string
}

export function Divider({hrColor}:DividerProps){
    return  <hr className={`bg-${hrColor}`} />
        
}