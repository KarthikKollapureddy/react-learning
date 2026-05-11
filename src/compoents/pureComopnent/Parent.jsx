import react, {useState, memo, useRef, useEffect} from 'react'
import Child from './Child.jsx';
import TextInput from '../Input/TextInput.jsx';
const MemoizedChild = 
    // Child;
    memo(Child); // Use memo to prevent unnecessary re-renders of the Child component when the props haven't changed.
export default function Parent(){
    console.log("🔴 Parent RENDERED");
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const counter = useRef(0);
    useEffect(() => {
        counter.current += 1;
        console.log("Counter Parent:", counter.current);
    }
    , [name, email])
    
    return(
        <>
        {name && email && (
            <MemoizedChild name={name}  />
        )}
        <TextInput className="shadow-xl bg-amber-50 color-black text-black " type="text" placeholder="Name" value={name} onChange={(e) => {
            e.preventDefault();
            setName(e.target.value)}}>Name</TextInput>
        <TextInput className="shadow-xl bg-amber-50 color-black text-black " type="text" placeholder="Email" value={email} onChange={(e) => {
            e.preventDefault();
            setEmail(e.target.value)}}>Email</TextInput>
        </>
    )
}