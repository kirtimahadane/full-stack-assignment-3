interface TagProps{
    text:string,
    txtColor:string,
    bgCol:string
}
export function Tag({text, txtColor, bgCol}:TagProps){
    return <span className={`bg-${bgCol} text-${txtColor} p-2 rounded-xl mt-4`}>{text}</span>

}