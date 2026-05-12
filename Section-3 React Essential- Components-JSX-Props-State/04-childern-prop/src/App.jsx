// vid : 42, 43
//instead of using img normally like we do in JS, here we use import method as if we do normally then img might get lost in building process


import Header from './components/Header/Header.jsx';
import {CORE_CONCEPTS} from './data.js';
import CoreConcepts from "./components/CoreConcepts/CoreConcepts";
import componentsImg from './assets/components.png';
import TabButton from './components/TabButton.jsx';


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
                <section id="examples">
                    <h2>Examples</h2>
                    <menu>
                        {/*if we simply put the content b/w the component tags, that will not show on the screen because we have to use children props to display it*/}
                        <TabButton>Components</TabButton>
                        <TabButton>JSX</TabButton>
                        <TabButton>Props</TabButton>
                        <TabButton>State</TabButton>


                    </menu>
                </section>
            </main>
        </div>
    );
}

export default App;