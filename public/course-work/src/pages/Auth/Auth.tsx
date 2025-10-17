import React from 'react'
import styles from './auth.module.css'
import { Link } from 'react-router-dom'


export default function Auth() {
    return (
        <section className={styles.auth}>
            <div className={styles.authContainer}>
                <h1 className={styles.title}>Pleas Log in</h1>
                <span className={styles.inputText}>Login</span>
                <input type="text" placeholder='Login' />
                <span className={styles.inputText}>Email</span>
                <input type="email" placeholder='Email' />
                <span className={styles.inputText}>Password</span>
                <input type="password" placeholder='Password' />
                <span className={styles.inputText}>Confirm Password</span>
                <input type="password" placeholder='Confirm Password' />
                <div className={styles.rememberMe}>
                    <span id={styles.inputText}>Remember me</span>
                    <input type="checkbox" name="RememberMe" />
                </div>
                <button className={styles.button}>Log in</button>
                <p className={styles.text}>Don't have an account? <Link to="/register" className={styles.link}>Register</Link></p>

            </div>

        </section>



    )


}