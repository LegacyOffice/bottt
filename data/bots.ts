export interface Bot {
    id: string;
    name: string;
    description: string;
    category: string;
    link: string;
    icon: string;
    features: string[];
}

export const bots: Bot[] = [
    {
        id: "paybot",
        name: "PayBot",
        description: "Premium Telegram payment solution. Visit paybot.makylegacy.com for more information.",
        category: "Commerce",
        link: "https://t.me/PayBotSetup_bot",
        icon: "💳",
        features: ["Secure Payments", "Instant Settlement", "Custom Setup"],
    },
    {
        id: "cloud-manager",
        name: "Cloud Manager",
        description: "Efficiently manage your cloud solutions and infrastructure directly from Telegram.",
        category: "Infrastructure",
        link: "https://t.me/CloudGeneralbot",
        icon: "☁️",
        features: ["Resource Monitoring", "Automated Backups", "Instance Control"],
    },
];
