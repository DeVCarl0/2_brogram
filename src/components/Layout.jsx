export default function Layout(props){

const {children} = props

const header = (
    <header>
        <h1 className="text-gradient">The Brogram</h1>
        <p><strong>The 30 simple Workouts Program</strong></p>
    </header>
)

const footer = (
    <footer>
        <p>Built by <a href="https://www.linkedin.com/in/carlo-candor-444091212/" target="_blank">Carl Dev</a><br/>Style with<a href="https://www.fantacss.smoljames.com" target="_blank"> FantaCSS</a></p>
    </footer>
)

//https://www.YOUR_USERNAME.netlify.app

return(
    <>
    {header}
    {children}
    {footer}
    </>
)
}