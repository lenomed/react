const year = new Date().getFullYear();
function Footer(){
    return(
        <footer>
            <p>&copy; {year} Peak Fitness Studio. All rights reserved.</p>
        </footer>
    )
}

export default Footer;