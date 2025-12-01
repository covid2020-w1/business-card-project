import facebookIcon from "../assets/facebook.png"
import githubIcon from "../assets/twitter.png"
import instagramIcon from "../assets/github.png"
import twitterIcon from "../assets/instagram.png"

export default function Footer(){
    return(
      <footer>
        <a href="" className="social-link">
          <span className="icon-placeholder medium">
            <img src={facebookIcon} alt="" className="icon" />
            </span>
        </a>
        <a href="" className="social-link">
          <span className="icon-placeholder medium">
            <img src={githubIcon} alt="" className="icon" />
          </span>
        </a>
        <a href="" className="social-link">
          <span className="icon-placeholder medium">
            <img src={instagramIcon} alt="" className="icon" />
          </span>
        </a>
        <a href="" className="social-link">
          <span className="icon-placeholder medium">
            <img src={twitterIcon} alt="" className="icon" />
          </span>
        </a>
      </footer>        
    )
}