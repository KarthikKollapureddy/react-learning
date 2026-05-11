export default function TextInput({children, ...props}){
    return(
        <>
            <label className="shadow-xl p-2 m-1">{children}</label>
            <input {...props} className="shadow-xl bg-amber-50 color-black m-3 text-black " type="text"/>
            <br />
        </>
    )
}