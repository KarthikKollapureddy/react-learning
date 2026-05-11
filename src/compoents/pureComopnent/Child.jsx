import react, {useRef, useEffect} from 'react'
export default function Child({name, email="default email"}){
    const counter = useRef(null);
    console.log("🔴 Child RENDERED");
    useEffect(() => {
        counter.current += 1;
        console.log("Counter Child: ", counter.current);
    }
    , [name, email])
    return(
        <>
            <div>
                <span className="text-2xl bg-teal-20 cursor-text mr-5">Username: {name}</span>
                <span className="text-2xl bg-yellow-10 cursor-text">Email: {email}</span>
            </div>
        </>
    )
}