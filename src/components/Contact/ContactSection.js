import React from "react";
import { TelephoneFill, EnvelopeFill, GeoAltFill, Facebook, Instagram } from "react-bootstrap-icons";
import ContactBG from "../../assets/img/contact-bg.jpg";

import "./Contact.css";

export default function ContactSection() {
    return (
        <section
            className="arz-contact"
            style={{
                backgroundImage: `url(${ContactBG})`,
            }}
            dir="rtl"
        >
            <div className="arz-contact-overlay">
                <h2>تواصل معنا</h2>

                <div className="arz-contact-boxes">

                    <div className="contact-box">
                        <div className="icon-circle">
                            <GeoAltFill size={30} color="#fff" />
                        </div>
                        <p>شركة الآرز للأيس كريم المحدودة</p>
                        <p>P.O.Box: 20</p>
                        <p>المنطقة الصناعية الشرقية</p>
                        <p>نابلس، فلسطين</p>
                    </div>

                    <div className="contact-box">
                        <div className="icon-circle">
                            <EnvelopeFill size={30} color="#fff" />
                        </div>
                        <p>info@alarz.ps</p>
                    </div>

                    <div className="contact-box">
                        <div className="icon-circle">
                            <TelephoneFill size={30} color="#fff" />
                        </div>
                        <p>+970 9 232277</p>
                        <p>+970 9 2326222</p>
                        <small>اطلب الرقم 972 بدلا من 970 عند الاتصال من الدول غير العربية</small>
                    </div>
                </div>

                <div className="social-icons">
                    <Facebook size={34} color="#f7941d" />
                    <Instagram size={34} color="#f7941d" />
                </div>
            </div>
        </section>
    );
}
