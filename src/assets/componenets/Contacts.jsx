import React from 'react'
import { BsTelegram } from "react-icons/bs";
import { MdOutlineMail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { useTranslation } from 'react-i18next';

export default function Contacts() {
  const { t } = useTranslation();
  return (
    <>
      <section className="contacts container">

        <div className="contacts__box">
          <div className="contacts__box_left">
            <h1 > {t("contacts_text")}</h1>
          </div>
          <div className="contacts__box_card">
            <div className="contacts__box_card_item">
              <MdOutlineMail className='icon' />
              email: mazurenko.olesya@list.ru

            </div>
            <div className="contacts__box_card_item">
              <a
                className="contacts__box_card_item"
                href="https://t.me/tipolesyapa"
                target="_blank"
                rel="noreferrer"
              >
                <BsTelegram className="icon2" />
                telegram: @tipolesyapa
              </a>

            </div>
            <div className="contacts__box_card_item">
              <FiPhone className='icon3' />
              +998 (33) 333-22-33</div>

          </div>




        </div>
      </section>


    </>
  )
}

