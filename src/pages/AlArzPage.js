import React from "react";
import Header from "../components/Header/Header"
import ProductSection from "../components/Product/ProductSection";
import ContactSection from "../components/Contact/ContactSection";
import Footer from "../components/Footer/Footer";
import ProductBanner from "../assets/img/Product-Banner.jpg";

import almondImg from "../assets/products-single/almonds-small.png";
import strawberryImg from "../assets/products-single/strawberry-small.png";
import chocolateImg from "../assets/products-single/chocolate-small-2.png";
import caramel from "../assets/products-single/A-caramel-small.png";
import StrawberryCheesecake from "../assets/products-single/Arz-cream-(Strawberry-Cheesecake)-Small.png";
import cookies from "../assets/products-single/c-cookies-small.png";

import CaramelFamily from "../assets/products-family/A--Caramel-small.png";
import Cherries from "../assets/products-family/A--Cherries-small.png";
import chocolateFamily from "../assets/products-family/c-chocolate-Small.png";
import hazelnut from "../assets/products-family/c-hazelnut-Small.png";
import rollPic from "../assets/products-family/roll-pic1-small.png";
import StrawberryCheesecakeFamily from "../assets/products-family/Strawberry-Cheesecake-small.png";

import ScoopsSmall from "../assets/product-occasions/Scoops-small.png";

export default function AlArzPage() {
    const singleServe = [
        { image: chocolateImg, name: "تشارمز", sub: "كوكيز & كريم" },
        { image: strawberryImg, name: "تشامرز", sub: "فراولة والشوكلاتة البيضاء" },
        { image: almondImg, name: "تشامرز", sub: "لوز" },
        { image: caramel, name: "أرز كريم", sub: "كراميل بالقرفة" },
        { image: StrawberryCheesecake, name: "أرز كريم", sub: "تشيزكيك الفراولة" },
        { image: cookies, name: "تشامرز", sub: "شوكولاتة" },
    ];

    const familyPacks = [
        { image: rollPic, name: "رول", sub: "الفستق المحمص و المستكة العربية" },
        { image: hazelnut, name: "قطع تشارمز", sub: "بندق" },
        { image: chocolateFamily, name: "قطع تشارمز", sub: "شوكولاتة" },
        { image: Cherries, name: "أرز بريميوم", sub: "كرز" },
        { image: CaramelFamily, name: "أرز بريميوم", sub: "كراميل" },
        { image: StrawberryCheesecakeFamily, name: "أرز بريميوم", sub: "تشيزكيك الفراولة" },
    ];

    const occasions = [
        { image: ScoopsSmall, name: "سكوبس 4.5 لتر" },
    ];

    return (
        <>
            <Header />

            <section className="arz-hero">
                <img src={ProductBanner} alt="Hero Banner" />
            </section>

            <ProductSection title="حصة واحدة" items={singleServe} />
            <ProductSection title="عبوات عائلية" items={familyPacks} />
            <ProductSection title="عبوات المناسبات" items={occasions} singleColumn />

            <ContactSection />
            <Footer />
        </>
    );
}
