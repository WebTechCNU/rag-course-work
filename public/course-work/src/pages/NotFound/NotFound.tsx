import React from "react";
import {Link} from "react-router-dom";
import styles from "./NotFound.module.css";
export default function NotFound() {
  return( 
    <div className={styles.page}>
    <section className={styles.container}>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.message}>Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className={styles.link}>Go back to Home</Link>
    </section>
    </div>
)}