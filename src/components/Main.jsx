import emailIcon from "../assets/mail.png"
import linkedinIcon from "../assets/linkedin.png"

export default function Footer(){
    return(
      <main>
        <div className="square">
          <img src="/src/assets/headshot_2-low_res.jpg"/>
        </div>
        <h1>David Jelke</h1>
        <p className="role">Fullstack UX Designer/Developer</p>
        <p className="portfolio-link">djelke.com</p>
        <div className="button-row">
          <a href="#" className="button email">
            <span className="icon-placeholder small">
              <img src={emailIcon} alt="" className="icon" />         
            </span>
            <p className="btn-text">Email</p>
          </a>
          <a href="#" className="button linkedin">
            <span className="icon-placeholder small">
              <img src={linkedinIcon} alt="" className="icon" />
            </span>
            <p className="btn-text">LinkedIn</p>
          </a>
        </div>
      </main>
    )
}