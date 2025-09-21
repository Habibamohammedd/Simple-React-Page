import reactLogo from './assets/react.svg';
function Navbar() {
    return (
        <header>
            <nav>
                <img src={reactLogo} alt="react" />
                <span>ReactFacts</span>
            </nav>
        </header>
    )
}

export default Navbar;