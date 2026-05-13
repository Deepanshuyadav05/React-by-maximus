export default function TabButton({children, onSelect}){



    return (
        <li>
            {/*Value inside any event listener is always a function */}
            <button onClick={onSelect} >{children}</button>
        </li>
    )
}