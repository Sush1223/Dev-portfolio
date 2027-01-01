import {WindowsControls} from "#components/index.js";
import {Search} from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {locations} from "#constants/index.js";
import useLocationStore from "#store/location.js";
import clsx from "clsx";
import useWindowStore from "#store/window.js";

const Finder = () => {
    const {activeLocation, setActiveLocation} = useLocationStore()
    const {openWindow} = useWindowStore()

    const openItem = (item) => {

        if (item.fileType === 'pdf') return openWindow("resume")
        if (item.kind === 'folder') return setActiveLocation(item)

        if (item.href) return window.open(item.href, "_blank")
        if (item.fileType === 'txt') return openWindow("txtfile", item)
        if (item.fileType === 'img') return openWindow("imgfile", item)

        openWindow(`${item.kind}${item.fileType}`, item)

    }

    const renderList = (items, name) => (
        <div>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li className={clsx(item.id === activeLocation.id ? "active" : "not-active")}
                        key={item.id} onClick={() => setActiveLocation(item)}>
                        <img src={item.icon} className="w-4" alt={item.name}/>
                        <p className="text-sm font-medium truncate">{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    )


    return (
        <>
            <div id="window-header">
                <WindowsControls target="finder"/>
                <Search className="icon"/>
            </div>

            <div className="bg-white flex h-full">
                <div className="sidebar">
                    {renderList(Object.values(locations), "Favourites")}
                    {renderList(locations.work.children, "My Projects")}
                </div>
                <ul className="content">
                    {activeLocation?.children.map((item) => (
                        <li key={item.id} className={item.position} onClick={() => openItem(item)}>
                            <img src={item.icon} alt={item.name}/>
                            <p>{item.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

const FinderWindow = WindowWrapper(Finder, "finder")
export default FinderWindow
