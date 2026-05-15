import {CORE_CONCEPTS} from "../data.js";
import CoreConcepts from "./CoreComponents/CoreConcepts.jsx";

export default function CoreConcept() {
    return (
        <section id="core-concepts">
            <h2>Core concepts</h2>
            <ul>


                {/*listing data dynamically*/}
                {CORE_CONCEPTS.map((conceptItem) => {
                        return <CoreConcepts key={conceptItem.title} {...conceptItem} />
                    }
                )}

            </ul>
        </section>
    )
}
