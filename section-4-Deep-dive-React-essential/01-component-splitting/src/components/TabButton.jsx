export default function TabButton({children, onSelect, isSelected}){



    return (
        <li>
            {/*Value inside any event listener is always a function */}
            <button className={isSelected ? 'active' : undefined} onClick={onSelect} >{children}</button>
        </li>
    )
}