import styles  from "./Sidebar.module.css";

function Sidebar() {

    const links = [
        { icon: "fa-chart-line", title: "Status" },
        { icon: "fa-user", title: "Users management" },
        { icon: "fa-building", title: "Projects management" },
        { icon: "fa-building", title: "Developers management" },
        { icon: "fa-globe", title: "CMS" },
        { icon: "fa-message", title: "Live Chat" },
    ]

    return (
        <aside className={`${styles.sidebar}min-vh-100 py-4`}>
            <div>Dashboard</div>

            <nav>
                {links.map((link, index) => (
                    <div className="navItem" key={index}>
                        <i className={`fa-solid ${link.icon}`}></i>
                        <span className="title">{link.title}</span>
                    </div>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar;