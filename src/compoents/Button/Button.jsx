import './Button.css'
export default function Button({children}){
    return(
        <button className="customButton" type="button">{children}</button>
    )
}