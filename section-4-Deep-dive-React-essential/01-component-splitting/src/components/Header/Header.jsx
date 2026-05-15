import reactImg from '../../assets/react-core-concepts.png';
import './Header.css'

//displaying dynamic content
const reactDescription = ['Crucial', 'Core', 'Fundamental'];

function genRandomIdx(max){
    return Math.floor(Math.random() * max) ;
}

function Header(){

    const description = reactDescription[genRandomIdx(3)];

    return (
        <header>
            {/*//using imported img*/}
            <img src={reactImg} alt="Stylized atom" />
            <h1>React Essentials</h1>
            <p>
                {/*dynamic value*/}
                {description} React concepts you will need for almost any app you are
                going to build!
            </p>
        </header>
    )
}

export default Header;