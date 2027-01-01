import {locations} from "#constants/index.js";
import clsx from "clsx";
import {useGSAP} from "@gsap/react";
import {Draggable} from "gsap/Draggable";
import useWindowStore from "#store/window.js";
import useLocationStore from "#store/location.js";

const Home = () => {

    const projects = locations.work?.children
    const {openWindow} = useWindowStore()
    const {setActiveLocation} = useLocationStore()
    useGSAP(() => {
        Draggable.create(".folder")
    }, [])

    const openProjectFinder = (project) => {
        setActiveLocation(project)
        openWindow("finder")
    }

    return (
        <section id="home">
            <ul>
                {projects.map((project) => (
                    <li onClick={() => openProjectFinder(project)} key={project.id}
                        className={clsx("group folder", project.windowPosition)}>
                        <img src="images/folder.png" alt={project.name}/>
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>

    )
}
export default Home;
