import "../../styles/all.css"
import "./about.css"
import aboutphoto from "../../img/about-img.png"
import aboutbg from "../../img/about-img-bg.png"
import { useTranslation } from "react-i18next";

function About(){
              const { t } = useTranslation();

    
    return(
        <>
        <div className="about" data-aos = "fade-left">
            <div className="left">
               <div className="info">
                 <h1>{t("about")}</h1>
                <span>{t("after_about")}</span>
                <p>{t("text_about")}</p>
               </div>
               <div className="flex">
                <div className="frist">
                    <div className="icon">
                          <i className="fa-solid fa-headset"></i>

                </div>
                <div className="text">
                    <h4>{t("onebranch")}</h4>
                    <p>

{t("text_onebranch")}
</p>                </div>
                </div>
                <div className="second">
                    <div className="icon">
                              <i className="fa-solid fa-gears"></i>


                    </div>
                    <div className="text">
                 <h4>{t("twobranch")}</h4>
                    <p>

{t("text_twobranch")}
</p> 


                    </div>
                </div>
               </div>

            </div>
            <div className="right">
               <div className="image">
                 <img src={aboutphoto} alt="" />
                                <img src={aboutbg} className="background" alt="" />

               </div>

            </div>
        </div>
        </>
    )
}
export default About