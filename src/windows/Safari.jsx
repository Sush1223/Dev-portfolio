import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowsControls} from "#components/index.js";
import {ChevronLeft, ChevronRight, Copy, PanelLeft, Plus, Search, Share, ShieldHalf} from "lucide-react";

const Safari = () => {
    return (
        <>
            <div id="window-header">
                <WindowsControls target="safari"/>
                <PanelLeft className="ml-10 icon"/>

                <div className="flex items-center gap-1 ml-5">
                    <ChevronLeft className="icon"/>
                    <ChevronRight className="icon"/>
                </div>
                <div className="flex-1 flex-center gap-3">
                    <ShieldHalf className="icon"/>

                    <div className="search">
                        <Search className="icon"/>
                        <input type="text" placeholder="Search or Enter Website name" className="flex-1"/>
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <Share className="icon"/>
                    <Plus className="icon"/>
                    <Copy className="icon"/>
                </div>
            </div>
            <div className="blog">
                <h2>My Developer Blogs</h2>
                <div className="py-16 text-center">
                    <p className="text-3xl font-bold tracking-tight text-gray-600">
                        Blogs coming soon...
                    </p>
                </div>

                {/*
                <div className="space-y-8">
                    {blogPosts.map(({id, date, title, link, image}) => (
                        <div key={id} className="blog-post">
                            <div className="col-span-2">
                                <img src={image} alt={title}/>
                            </div>

                            <div className="content">
                                <p>{date}</p>
                                <h3>{title}</h3>
                                <a href={link} target="_blank" rel="noopener noreferrer">
                                    Visit Profile <MoveRight className="icon-hover"/>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
    */}
            </div>
        </>
    )
}

const SafariWindow = WindowWrapper(Safari, "safari")
export default SafariWindow;
