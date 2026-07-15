import React from 'react';
import { useTranslation } from 'react-i18next';


export default function Home() {
  const { t } = useTranslation();
  return (
    <>



      <div className="home ">
        <div className="home__info container">
          <h1 className="home__info_main small">
            {t("welcome_1")}
          </h1>

          <h2 className="home__info_main">
            {t("welcome_2_part1")} <span>{t("welcome_2_name")}</span>,
            {t("welcome_2_part2")} <span>{t("welcome_2_role")}</span>
          </h2>
        </div>

      </div>




    </>








  )
}

