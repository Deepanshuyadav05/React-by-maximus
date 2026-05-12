// vid : 42, 43
//instead of using img normally like we do in JS, here we use import method as if we do normally then img might get lost in building process
import reactImg from './assets/react-core-concepts.png';
const reactDescriptions = ['Fundamental', 'Crucial', 'Core'];
import componentsImg from './assets/components.png';
import {CORE_CONCEPTS} from './data.js';


function genRandomInt(max) {
    return Math.floor(Math.random() * (max + 1));
}

function Header() {
    return (
        <header>
            <img src={reactImg} alt="Stylized atom" />
            <h1>React Essentials</h1>
            <p>
                {/*outputting dynamic value using {} as what ever code we put inside these {} that will be processed like JS*/}
                {reactDescriptions[genRandomInt(2)]} React concepts you will need for almost any app you are going to build!
            </p>
        </header>
    );
}

/*function CoreConcepts(props){
    return (
        <>
            <li>
                <img src={props.image} alt={props.title}/>
                <h3>{props.title}</h3>
                <p>{props.description}</p>
            </li>
        </>
    )
}*/
//instead of using props.images ande ect, everytime . we can use object destructuring
function CoreConcepts({image, title, description}) {
    return (
        <>
            <li>
                <img src={image} alt={title}/>
                <h3>{title}</h3>
                <p>{description}</p>
            </li>
        </>
    )
}

function App() {
    return (
        <div>
            <Header />
            <main>
                <section id="core-concepts">
                    <h2>Core Concepts</h2>
                    <ul>
                        <CoreConcepts
                            title="Components"
                            description="The core UI building block"
                            image={componentsImg}
                        />
                        <CoreConcepts
                            title={CORE_CONCEPTS[1].title}
                            description={CORE_CONCEPTS[1].description}
                            image={CORE_CONCEPTS[1].image}
                        />
                        <CoreConcepts {...CORE_CONCEPTS[2]} />
                        <CoreConcepts
                            title={CORE_CONCEPTS[3].title}
                            description={CORE_CONCEPTS[3].description}
                            image={CORE_CONCEPTS[3].image}
                        />

                    </ul>
                </section>
            </main>
        </div>
    );
}

export default App;