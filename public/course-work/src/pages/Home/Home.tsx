import styles from "./home.module.css";
import Footer from "../../component/Footer/Footer";
import Nav from "../../component/Nav";
import React from "react";

export default function Home() {
    return (
        <div className={styles.home}>
            <Nav></Nav>
            <Footer></Footer>

        </div>
    )
}