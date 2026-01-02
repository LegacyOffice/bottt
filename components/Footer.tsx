"use client";

import { useEffect, useState } from "react";
import styles from "@/app/Home.module.css";

export default function Footer() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className={`${styles.footer} glass`}>
            <p>&copy; {year} Makylegacy.com. All rights reserved.</p>
        </footer>
    );
}
