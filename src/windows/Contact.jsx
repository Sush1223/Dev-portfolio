import {WindowsControls} from "#components/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {socials} from "#constants/index.js";

const Contact = () => {
    return (
        <>
            <div id="window-header">
                <WindowsControls target="contact"/>
                <h2>Contact Me</h2>
            </div>

            <div className="p-5 space-y-5">
                <img src="/images/me.png" alt="Sushant" className="w-20 rounded-full "/>
                <h3>Let's Connect</h3>
                <p>Hi, I'm Sushant — Full-Stack MERN Developer. Let’s talk tech!.</p>
                <p>palsush254@gmail.com</p>
                <ul>
                    {socials.map(({id, text, icon, bg, link}) => (
                        <li key={id} style={{backgroundColor: bg}}>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                <img src={icon} alt={text} className="size-5"/>
                                <p>{text}</p>
                            </a>

                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

const ContactWindow = WindowWrapper(Contact, 'contact')
export default ContactWindow
