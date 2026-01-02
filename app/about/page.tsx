"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import styles from "../Home.module.css";
import { Shield, Zap, Cpu, Users } from "lucide-react";

export default function About() {
    const features = [
        {
            icon: <Shield className="w-8 h-8 text-primary" />,
            title: "Secure & Reliable",
            description: "Our bots are built with security at the core, ensuring your data and community remain protected 24/7."
        },
        {
            icon: <Zap className="w-8 h-8 text-secondary" />,
            title: "Lightning Fast",
            description: "Optimized performance and high-speed execution for seamless user interactions and automation."
        },
        {
            icon: <Cpu className="w-8 h-8 text-accent" />,
            title: "Advanced AI",
            description: "Leveraging state-of-the-art AI models to provide intelligent responses and complex task automation."
        },
        {
            icon: <Users className="w-8 h-8 text-primary" />,
            title: "Scalable Solutions",
            description: "Engineered to handle thousands of concurrent users without compromising on speed or reliability."
        }
    ];

    return (
        <PageTransition>
            <main className={styles.mainContainer}>
                <section className={styles.hero}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className={styles.heroTitle}>
                            About <span className="text-gradient">Makylegacy</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            We are a team of expert developers dedicated to pushing the boundaries of Telegram automation.
                            Our mission is to provide premium, high-performance bot solutions for businesses and communities worldwide.
                        </p>
                    </motion.div>
                </section>

                <section className={styles.showcase} style={{ paddingTop: 0 }}>
                    <div className={styles.botsGrid}>
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="glass"
                                style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{feature.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
            </main>
        </PageTransition>
    );
}
