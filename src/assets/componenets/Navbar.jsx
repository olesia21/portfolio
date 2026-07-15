import { changeLanguage } from 'i18next';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
export default function Navbar() {

  const {i18n , t } = useTranslation()



  const changeLang = () => {
  const newLang = i18n.language === "ru" ? "en" : "ru";
  i18n.changeLanguage(newLang);
  localStorage.setItem("lang" , newLang);
  }
  return (
  <>
   <nav className="nav container">
    
      <div className="logo">
        PORTFOLIO
      </div>

      <ul className="nav__links">
        <NavLink
         to="/"
        >
          <h1 className='nav__links_link'>{t("home")}</h1>
  
        </NavLink>

        <NavLink
         to="/skills"
        >
       <h2 className='nav__links_link' >{t("skills")}</h2>
        </NavLink>

        <NavLink
         to="/works"
        >
        <h3  className='nav__links_link'>{t("projects")}</h3>
        </NavLink>
        <NavLink
         to="/contacts"
        >
       <h4 className='nav__links_link'>{t("contacts")}</h4>
        </NavLink>

      </ul>


      <button className="nav__lang" onClick={changeLang} >{i18n.language}</button>


    </nav>
  
  
  </>
  )
}
