import React from "react";
import logo from "../../assets/img/logo-b.png"
import "./Header.css";

export default function Header() {
    return (
        <header className="arz-header" dir="rtl">
            <div className="arz-header-top">
                <div className="arz-logo-wrapper">
                    <img src={logo} className="arz-logo" alt="Al-Arz Logo" />
                </div>
                <nav className="arz-navbar">
                    <a href="#/">الرئيسية</a>

                    <div className="dropdown">
                        <a href="#/" className="drop-btn">من نحن ▾</a>
                        <div className="dropdown-menu">
                            <a href="#/">قصتنا</a>
                            <a href="#/">الصحة والجودة</a>
                            <a href="#/">الموزعين</a>
                            <a href="#/">الشهادات</a>
                        </div>
                    </div>

                    <div className="dropdown">
                        <a href="#/" className="drop-btn">منتجاتنا ▾</a>
                        <div className="dropdown-menu">
                            <a href="#/">حصة واحدة</a>
                            <a href="#/">عبوات عائلية</a>
                            <a href="#/">عبوات للمناسبات</a>
                        </div>
                    </div>

                    <a href="#/">الأخبار</a>
                    <a href="#/">اتصل بنا</a>
                </nav>

                <div className="arz-left">

                    <a href="#/" className="social-icon fb">
                        <i className="bi bi-facebook"></i>
                    </a>

                    <a href="#/" className="social-icon insta">
                        <i className="bi bi-instagram"></i>
                    </a>

                    <a href="#/" className="eng">English</a>

                </div>
            </div>
        </header>
    );
}
