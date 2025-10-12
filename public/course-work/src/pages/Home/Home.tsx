import styles from "./home.module.css";
import Nav from "../../component/Nav";
import React from "react";

export default function Home() {
    return (
        <div className={styles.home}>
            <Nav></Nav>
        </div>
    )
}