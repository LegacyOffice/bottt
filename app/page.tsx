"use client";

import { motion } from "framer-motion";
import BotCard from "@/components/BotCard";
import { bots } from "@/data/bots";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "./Home.module.css";

export default function Home() {

    return (
        <PageTransition>
            <main className={styles.mainContainer}>
                <section className={styles.hero}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className={styles.heroTitle}>
                            Powerful <span className="text-gradient">Telegram Bots</span> <br />
                            by <span className="text-gradient">Makylegacy</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Elevate your digital presence with high-performance Telegram automation.
                            We engineer premium bot solutions designed for scale and reliability.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#showcase" className={styles.btnPrimary}>Explore Showcase</a>
                            <a href="https://makylegacy.com/contact" className={styles.btnSecondary}>Get Custom Bot</a>
                        </div>
                    </motion.div>
                </section>

                <section id="showcase" className={styles.showcase}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Our <span className="text-gradient">Bots</span></h2>
                        <p className={styles.sectionDescription}>Discover the perfect bot for your community or business.</p>
                    </div>

                    <div className={styles.botsGrid}>
                        {bots.map((bot, index) => (
                            <motion.div
                                key={bot.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <BotCard bot={bot} />
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
