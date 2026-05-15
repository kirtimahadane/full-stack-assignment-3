
interface TagProps{
    text:string,
    bgCol:"pink"|"blue"|"cyan",
    txtCol:string
}

    

    
export function Tag({text, bgCol, txtCol="text-white"}:TagProps){
const bgColClasses={
blue:"bg-blue-500",
cyan:"bg-cyan-500",
pink:"bg-pink-500"
}
    return <span className={`${bgColClasses[bgCol]} ${txtCol} p-2 mt-4 mx-2 rounded-xl`}>{text}</span>

}