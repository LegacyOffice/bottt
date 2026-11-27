"use client";

import { motion } from "framer-motion";
import BotCard from "@/components/BotCard";
import { bots } from "@/data/bots";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "./Home.module.css";

const platformUpdates = [
    {
        icon: "🎯",
        title: "Rule-Based Giveaways",
        description: "Target all bot users, past paying customers, active subscribers, users expiring soon, or lapsed members — from 1-hour trials to 365-day grants with instant DM alerts."
    },
    {
        icon: "📊",
        title: "Live Admin Pulse & Expiry Tracking",
        description: "See active giveaway participants and time remaining on your Admin Panel, plus paginated expiring-user lists with real names, clickable IDs, and 1-tap Remind/Inbox actions."
    },
    {
        icon: "🤝",
        title: "Flexible Referrals & Bulk Promos",
        description: "Let vendors choose 1-party or 2-party referral rewards and run 1-month or multi-month bonus promotions directly from bot settings."
    }
];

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

                <section id="updates" className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Latest <span className="text-gradient">Platform Updates</span></h2>
                        <p className={styles.sectionDescription}>New tools built into PayBot for admins and vendors.</p>
                    </div>

                    <div className={styles.botsGrid}>
                        {platformUpdates.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className="glass"
                                style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.1 }}
                            >
                                <div style={{ fontSize: '2.2rem' }}>{item.icon}</div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{item.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
