export type Language = 'en' | 'nl' | 'fr'

export interface Translations {
    // Navigation
    nav: {
        services: string
        platforms: string
        process: string
        contact: string
        getStarted: string
    }
    // Hero Section
    hero: {
        badge: string
        title: {
            part1: string
            part2: string
        }
        subtitle: string
        cta1: string
        cta2: string
        trust: {
            registered: string
            euBased: string
            datadriven: string
        }
    }
    // Services Section
    services: {
        title: string
        subtitle: string
        service1: {
            title: string
            desc: string
            items: string[]
        }
        service2: {
            title: string
            desc: string
            items: string[]
        }
        service3: {
            title: string
            desc: string
            items: string[]
        }
        service4: {
            title: string
            desc: string
            items: string[]
        }
        service5: {
            title: string
            desc: string
            items: string[]
        }
        service6: {
            title: string
            desc: string
            items: string[]
        }
    }
    // Platforms Section
    platforms: {
        title: string
        subtitle: string
        items: {
            youtube: string
            tiktok: string
            instagram: string
            podcasts: string
            livestream: string
            twitter: string
            ads: string
            seo: string
        }
    }
    // Process Section
    process: {
        title: string
        subtitle: string
        steps: {
            step1: {
                title: string
                desc: string
                timeline: string
            }
            step2: {
                title: string
                desc: string
                timeline: string
            }
            step3: {
                title: string
                desc: string
                timeline: string
            }
            step4: {
                title: string
                desc: string
                timeline: string
            }
        }
    }
    // Contact Section
    contact: {
        title: string
        subtitle: string
        location: string
    }
    // Footer
    footer: {
        description: string
        navigation: string
        legal: string
        imprint: string
        privacy: string
        terms: string
        companyInfo: {
            name: string
            address1: string
            address2: string
            companyNumber: string
        }
        copyright: string
        registered: string
    }
    // Cookie Consent
    cookies: {
        title: string
        message: string
        accept: string
        reject: string
        learnMore: string
    }
}

export const translations: Record<Language, Translations> = {
    en: {
        nav: {
            services: 'Services',
            platforms: 'Platforms',
            process: 'Process',
            contact: 'Contact',
            getStarted: 'Get Started'
        },
        hero: {
            badge: 'Full-Service Digital Marketing Agency',
            title: {
                part1: 'Strategic Marketing for',
                part2: 'Content Creators'
            },
            subtitle: 'We partner with digital creators to build sustainable, profitable businesses. From multi-platform content strategy to revenue optimization, we provide the expertise you need to scale.',
            cta1: 'Book Strategy Call',
            cta2: 'View Services',
            trust: {
                registered: 'Registered Belgian BV',
                euBased: 'EU-Based Operations',
                datadriven: 'Data-Driven Results'
            }
        },
        services: {
            title: 'Comprehensive Creator Services',
            subtitle: 'End-to-end marketing solutions designed specifically for content creators across all major platforms',
            service1: {
                title: 'Multi-Platform Content Strategy',
                desc: 'Strategic content planning across YouTube, TikTok, Instagram, podcasts, and social media. Platform-specific optimization and content calendars tailored to your audience.',
                items: [
                    'Long-form and short-form video strategy',
                    'Content calendar management',
                    'Live streaming optimization',
                    'Cross-platform repurposing systems'
                ]
            },
            service2: {
                title: 'Audience Growth & Acquisition',
                desc: 'Scale your reach through SEO optimization, paid advertising campaigns, and organic growth strategies. Data-driven approach to audience building.',
                items: [
                    'YouTube SEO & algorithm optimization',
                    'Paid ads management (Meta, TikTok, Google)',
                    'Community building strategies',
                    'Conversion funnel optimization'
                ]
            },
            service3: {
                title: 'Revenue & Monetization',
                desc: 'Build diversified revenue streams through strategic partnerships, digital products, memberships, and optimized sales funnels.',
                items: [
                    'Sales funnel design & optimization',
                    'Digital product development',
                    'Sponsorship strategy & negotiation',
                    'Email marketing & automation'
                ]
            },
            service4: {
                title: 'Analytics & Performance',
                desc: 'Comprehensive analytics tracking across all platforms. Monthly reporting with actionable insights and continuous optimization recommendations.',
                items: [
                    'Cross-platform analytics dashboard',
                    'Performance analysis & benchmarking',
                    'A/B testing & experimentation',
                    'Monthly strategic reviews'
                ]
            },
            service5: {
                title: 'Brand Partnerships',
                desc: 'Connect with brands that align with your content and values. Full partnership management from prospecting to contract negotiation.',
                items: [
                    'Brand prospecting & outreach',
                    'Rate card development',
                    'Contract negotiation & management',
                    'Sponsored content strategy'
                ]
            },
            service6: {
                title: 'Channel Management',
                desc: 'Complete channel management services including community engagement, content scheduling, and day-to-day operations across platforms.',
                items: [
                    'Multi-platform channel management',
                    'Community moderation & engagement',
                    'Content scheduling & coordination',
                    'Reputation management'
                ]
            }
        },
        platforms: {
            title: 'Platform Expertise',
            subtitle: 'We understand the unique requirements of each platform and algorithm. Our expertise spans the entire digital creator ecosystem.',
            items: {
                youtube: 'SEO, monetization, growth',
                tiktok: 'Viral content, trends',
                instagram: 'Reels, Stories, engagement',
                podcasts: 'Distribution, sponsorships',
                livestream: 'Twitch, YouTube Live',
                twitter: 'Engagement, growth',
                ads: 'Meta, Google, TikTok Ads',
                seo: 'Search optimization'
            }
        },
        process: {
            title: 'Our Process',
            subtitle: 'A proven methodology for sustainable creator growth',
            steps: {
                step1: {
                    title: 'Discovery & Audit',
                    desc: 'We analyze your current content, audience demographics, revenue streams, and growth trajectory. Comprehensive analytics review across all platforms to identify opportunities.',
                    timeline: 'Week 1 • Deliverable: Audit report & recommendations'
                },
                step2: {
                    title: 'Strategy Development',
                    desc: 'Based on audit findings, we create a customized growth strategy covering content, distribution, monetization, and paid acquisition. Platform-specific action plans with revenue projections.',
                    timeline: 'Week 2 • Deliverable: 90-day strategic roadmap'
                },
                step3: {
                    title: 'Implementation & Execution',
                    desc: 'Full execution of the strategy: content planning, community management, advertising campaigns, SEO optimization, and funnel building. You create, we handle the business operations.',
                    timeline: 'Ongoing • Deliverable: Day-to-day execution'
                },
                step4: {
                    title: 'Optimize & Scale',
                    desc: 'Monthly performance reviews with data-driven optimization. We amplify what works, eliminate underperformers, and continuously test new strategies to scale your business.',
                    timeline: 'Ongoing • Deliverable: Monthly reports & optimization'
                }
            }
        },
        contact: {
            title: 'Ready to Scale Your Creator Business?',
            subtitle: 'Book a complimentary 30-minute strategy consultation to discuss your goals and explore how we can help you grow.',
            location: 'Based in Antwerpen, Belgium • Registered Belgian BV • Serving creators globally'
        },
        footer: {
            description: 'Strategic marketing and monetization solutions for content creators. We help digital creators build sustainable, profitable businesses across all major platforms.',
            navigation: 'Navigation',
            legal: 'Legal',
            imprint: 'Imprint',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service',
            companyInfo: {
                name: 'Strawberry Solutions BV',
                address1: 'Kernenergiestraat 19/M12',
                address2: '2610 Antwerpen, Belgium',
                companyNumber: 'Company Number: BE 0793.919.660'
            },
            copyright: '© 2025 Strawberry Solutions BV. All rights reserved.',
            registered: 'Registered in Belgium • Company Number: BE 0793.919.660'
        },
        cookies: {
            title: 'We Value Your Privacy',
            message: 'We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.',
            accept: 'Accept All',
            reject: 'Reject All',
            learnMore: 'Learn More'
        }
    },
    nl: {
        nav: {
            services: 'Diensten',
            platforms: 'Platforms',
            process: 'Proces',
            contact: 'Contact',
            getStarted: 'Begin Nu'
        },
        hero: {
            badge: 'Full-Service Digitaal Marketing Bureau',
            title: {
                part1: 'Strategische Marketing voor',
                part2: 'Content Creators'
            },
            subtitle: 'Wij werken samen met digitale makers om duurzame, winstgevende bedrijven op te bouwen. Van multi-platform contentstrategie tot omzetoptimalisatie, wij bieden de expertise die u nodig heeft om te groeien.',
            cta1: 'Boek Strategiegesprek',
            cta2: 'Bekijk Diensten',
            trust: {
                registered: 'Geregistreerde Belgische BV',
                euBased: 'EU-Gebaseerde Activiteiten',
                datadriven: 'Data-Gedreven Resultaten'
            }
        },
        services: {
            title: 'Uitgebreide Creator Diensten',
            subtitle: 'End-to-end marketingoplossingen speciaal ontworpen voor contentmakers op alle grote platforms',
            service1: {
                title: 'Multi-Platform Contentstrategie',
                desc: 'Strategische contentplanning voor YouTube, TikTok, Instagram, podcasts en sociale media. Platform-specifieke optimalisatie en contentkalenders afgestemd op uw publiek.',
                items: [
                    'Lange en korte video strategie',
                    'Contentkalenderbeheer',
                    'Live streaming optimalisatie',
                    'Cross-platform hergebruiksystemen'
                ]
            },
            service2: {
                title: 'Publieksgroei & Acquisitie',
                desc: 'Vergroot uw bereik door SEO-optimalisatie, betaalde advertentiecampagnes en organische groeistrategieën. Data-gedreven aanpak voor publieksopbouw.',
                items: [
                    'YouTube SEO & algoritme optimalisatie',
                    'Beheer van betaalde advertenties (Meta, TikTok, Google)',
                    'Community building strategieën',
                    'Conversie funnel optimalisatie'
                ]
            },
            service3: {
                title: 'Omzet & Monetisatie',
                desc: 'Bouw gediversifieerde inkomstenstromen op door strategische partnerschappen, digitale producten, lidmaatschappen en geoptimaliseerde verkoopfunnels.',
                items: [
                    'Sales funnel ontwerp & optimalisatie',
                    'Ontwikkeling van digitale producten',
                    'Sponsoringstrategie & onderhandeling',
                    'E-mailmarketing & automatisering'
                ]
            },
            service4: {
                title: 'Analytics & Prestaties',
                desc: 'Uitgebreide analytics tracking op alle platforms. Maandelijkse rapportage met bruikbare inzichten en doorlopende optimalisatieaanbevelingen.',
                items: [
                    'Cross-platform analytics dashboard',
                    'Prestatie-analyse & benchmarking',
                    'A/B-testen & experimenteren',
                    'Maandelijkse strategische reviews'
                ]
            },
            service5: {
                title: 'Merkpartnerschappen',
                desc: 'Maak contact met merken die aansluiten bij uw content en waarden. Volledig partnership management van prospectie tot contractonderhandeling.',
                items: [
                    'Merkprospectie & outreach',
                    'Ontwikkeling van tariefkaarten',
                    'Contractonderhandeling & beheer',
                    'Gesponsorde content strategie'
                ]
            },
            service6: {
                title: 'Kanaalbeheer',
                desc: 'Volledige kanaalbeheerdiensten inclusief community engagement, contentplanning en dagelijkse activiteiten op verschillende platforms.',
                items: [
                    'Multi-platform kanaalbeheer',
                    'Community moderatie & engagement',
                    'Content planning & coördinatie',
                    'Reputatiebeheer'
                ]
            }
        },
        platforms: {
            title: 'Platform Expertise',
            subtitle: 'Wij begrijpen de unieke vereisten van elk platform en algoritme. Onze expertise omvat het hele digitale creator ecosysteem.',
            items: {
                youtube: 'SEO, monetisatie, groei',
                tiktok: 'Virale content, trends',
                instagram: 'Reels, Stories, engagement',
                podcasts: 'Distributie, sponsoring',
                livestream: 'Twitch, YouTube Live',
                twitter: 'Engagement, groei',
                ads: 'Meta, Google, TikTok Ads',
                seo: 'Zoekoptimalisatie'
            }
        },
        process: {
            title: 'Ons Proces',
            subtitle: 'Een bewezen methodologie voor duurzame creator groei',
            steps: {
                step1: {
                    title: 'Ontdekking & Audit',
                    desc: 'We analyseren uw huidige content, publieksdemografie, inkomstenstromen en groeibaan. Uitgebreide analytics review over alle platforms om kansen te identificeren.',
                    timeline: 'Week 1 • Oplevering: Auditrapport & aanbevelingen'
                },
                step2: {
                    title: 'Strategieontwikkeling',
                    desc: 'Op basis van audit bevindingen creëren we een op maat gemaakte groeistrategie voor content, distributie, monetisatie en betaalde acquisitie. Platform-specifieke actieplannen met omzetprojecties.',
                    timeline: 'Week 2 • Oplevering: 90-dagen strategische roadmap'
                },
                step3: {
                    title: 'Implementatie & Uitvoering',
                    desc: 'Volledige uitvoering van de strategie: contentplanning, community management, advertentiecampagnes, SEO-optimalisatie en funnel building. U creëert, wij regelen de bedrijfsvoering.',
                    timeline: 'Doorlopend • Oplevering: Dagelijkse uitvoering'
                },
                step4: {
                    title: 'Optimaliseren & Schalen',
                    desc: 'Maandelijkse prestatie reviews met data-gedreven optimalisatie. We versterken wat werkt, elimineren onderpresteerders en testen voortdurend nieuwe strategieën om uw bedrijf te laten groeien.',
                    timeline: 'Doorlopend • Oplevering: Maandelijkse rapporten & optimalisatie'
                }
            }
        },
        contact: {
            title: 'Klaar om Uw Creator Business te Laten Groeien?',
            subtitle: 'Boek een gratis strategieconsult van 30 minuten om uw doelen te bespreken en te ontdekken hoe wij u kunnen helpen groeien.',
            location: 'Gevestigd in Antwerpen, België • Geregistreerde Belgische BV • Wereldwijd actief'
        },
        footer: {
            description: 'Strategische marketing en monetisatieoplossingen voor contentmakers. Wij helpen digitale makers duurzame, winstgevende bedrijven op te bouwen op alle grote platforms.',
            navigation: 'Navigatie',
            legal: 'Juridisch',
            imprint: 'Colofon',
            privacy: 'Privacybeleid',
            terms: 'Algemene Voorwaarden',
            companyInfo: {
                name: 'Strawberry Solutions BV',
                address1: 'Kernenergiestraat 19/M12',
                address2: '2610 Antwerpen, België',
                companyNumber: 'Ondernemingsnummer: BE 0793.919.660'
            },
            copyright: '© 2025 Strawberry Solutions BV. Alle rechten voorbehouden.',
            registered: 'Geregistreerd in België • Ondernemingsnummer: BE 0793.919.660'
        },
        cookies: {
            title: 'Wij Respecteren Uw Privacy',
            message: 'We gebruiken cookies om uw browse-ervaring te verbeteren en ons verkeer te analyseren. Door op "Alles Accepteren" te klikken, stemt u in met ons gebruik van cookies.',
            accept: 'Alles Accepteren',
            reject: 'Alles Weigeren',
            learnMore: 'Meer Info'
        }
    },
    fr: {
        nav: {
            services: 'Services',
            platforms: 'Plateformes',
            process: 'Processus',
            contact: 'Contact',
            getStarted: 'Commencer'
        },
        hero: {
            badge: 'Agence de Marketing Digital à Service Complet',
            title: {
                part1: 'Marketing Stratégique pour',
                part2: 'Créateurs de Contenu'
            },
            subtitle: 'Nous nous associons avec des créateurs numériques pour bâtir des entreprises durables et rentables. De la stratégie de contenu multi-plateforme à l\'optimisation des revenus, nous offrons l\'expertise nécessaire pour évoluer.',
            cta1: 'Réserver une Consultation',
            cta2: 'Voir les Services',
            trust: {
                registered: 'BV Belge Enregistrée',
                euBased: 'Opérations Basées dans l\'UE',
                datadriven: 'Résultats Basés sur les Données'
            }
        },
        services: {
            title: 'Services Complets pour Créateurs',
            subtitle: 'Solutions marketing de bout en bout conçues spécifiquement pour les créateurs de contenu sur toutes les grandes plateformes',
            service1: {
                title: 'Stratégie de Contenu Multi-Plateforme',
                desc: 'Planification stratégique de contenu pour YouTube, TikTok, Instagram, podcasts et médias sociaux. Optimisation spécifique à chaque plateforme et calendriers de contenu adaptés à votre audience.',
                items: [
                    'Stratégie vidéo longue et courte durée',
                    'Gestion du calendrier de contenu',
                    'Optimisation du streaming en direct',
                    'Systèmes de réutilisation cross-plateforme'
                ]
            },
            service2: {
                title: 'Croissance & Acquisition d\'Audience',
                desc: 'Augmentez votre portée grâce à l\'optimisation SEO, aux campagnes publicitaires payantes et aux stratégies de croissance organique. Approche basée sur les données pour la construction d\'audience.',
                items: [
                    'SEO YouTube & optimisation d\'algorithme',
                    'Gestion des publicités payantes (Meta, TikTok, Google)',
                    'Stratégies de construction de communauté',
                    'Optimisation du tunnel de conversion'
                ]
            },
            service3: {
                title: 'Revenus & Monétisation',
                desc: 'Construisez des flux de revenus diversifiés grâce à des partenariats stratégiques, des produits numériques, des abonnements et des tunnels de vente optimisés.',
                items: [
                    'Conception & optimisation de tunnels de vente',
                    'Développement de produits numériques',
                    'Stratégie & négociation de parrainage',
                    'Marketing par email & automatisation'
                ]
            },
            service4: {
                title: 'Analytiques & Performance',
                desc: 'Suivi analytique complet sur toutes les plateformes. Rapports mensuels avec des insights actionnables et des recommandations d\'optimisation continues.',
                items: [
                    'Tableau de bord analytique cross-plateforme',
                    'Analyse de performance & benchmarking',
                    'Tests A/B & expérimentation',
                    'Revues stratégiques mensuelles'
                ]
            },
            service5: {
                title: 'Partenariats de Marques',
                desc: 'Connectez-vous avec des marques qui correspondent à votre contenu et vos valeurs. Gestion complète des partenariats de la prospection à la négociation de contrat.',
                items: [
                    'Prospection & outreach de marques',
                    'Développement de grille tarifaire',
                    'Négociation & gestion de contrats',
                    'Stratégie de contenu sponsorisé'
                ]
            },
            service6: {
                title: 'Gestion de Chaîne',
                desc: 'Services complets de gestion de chaîne incluant l\'engagement communautaire, la planification de contenu et les opérations quotidiennes sur les plateformes.',
                items: [
                    'Gestion de chaîne multi-plateforme',
                    'Modération & engagement communautaire',
                    'Planification & coordination de contenu',
                    'Gestion de réputation'
                ]
            }
        },
        platforms: {
            title: 'Expertise des Plateformes',
            subtitle: 'Nous comprenons les exigences uniques de chaque plateforme et algorithme. Notre expertise couvre l\'ensemble de l\'écosystème des créateurs numériques.',
            items: {
                youtube: 'SEO, monétisation, croissance',
                tiktok: 'Contenu viral, tendances',
                instagram: 'Reels, Stories, engagement',
                podcasts: 'Distribution, parrainage',
                livestream: 'Twitch, YouTube Live',
                twitter: 'Engagement, croissance',
                ads: 'Publicités Meta, Google, TikTok',
                seo: 'Optimisation de recherche'
            }
        },
        process: {
            title: 'Notre Processus',
            subtitle: 'Une méthodologie éprouvée pour une croissance durable des créateurs',
            steps: {
                step1: {
                    title: 'Découverte & Audit',
                    desc: 'Nous analysons votre contenu actuel, la démographie de votre audience, vos flux de revenus et votre trajectoire de croissance. Examen analytique complet sur toutes les plateformes pour identifier les opportunités.',
                    timeline: 'Semaine 1 • Livrable: Rapport d\'audit & recommandations'
                },
                step2: {
                    title: 'Développement de Stratégie',
                    desc: 'Sur la base des résultats de l\'audit, nous créons une stratégie de croissance personnalisée couvrant le contenu, la distribution, la monétisation et l\'acquisition payante. Plans d\'action spécifiques à chaque plateforme avec projections de revenus.',
                    timeline: 'Semaine 2 • Livrable: Feuille de route stratégique de 90 jours'
                },
                step3: {
                    title: 'Mise en Œuvre & Exécution',
                    desc: 'Exécution complète de la stratégie: planification de contenu, gestion de communauté, campagnes publicitaires, optimisation SEO et construction de tunnels. Vous créez, nous gérons les opérations.',
                    timeline: 'Continu • Livrable: Exécution quotidienne'
                },
                step4: {
                    title: 'Optimiser & Développer',
                    desc: 'Revues de performance mensuelles avec optimisation basée sur les données. Nous amplifions ce qui fonctionne, éliminons les sous-performants et testons continuellement de nouvelles stratégies pour développer votre entreprise.',
                    timeline: 'Continu • Livrable: Rapports mensuels & optimisation'
                }
            }
        },
        contact: {
            title: 'Prêt à Développer Votre Entreprise de Créateur?',
            subtitle: 'Réservez une consultation stratégique gratuite de 30 minutes pour discuter de vos objectifs et découvrir comment nous pouvons vous aider à grandir.',
            location: 'Basé à Anvers, Belgique • BV Belge Enregistrée • Au service des créateurs dans le monde'
        },
        footer: {
            description: 'Solutions de marketing stratégique et de monétisation pour créateurs de contenu. Nous aidons les créateurs numériques à construire des entreprises durables et rentables sur toutes les grandes plateformes.',
            navigation: 'Navigation',
            legal: 'Juridique',
            imprint: 'Mentions Légales',
            privacy: 'Politique de Confidentialité',
            terms: 'Conditions d\'Utilisation',
            companyInfo: {
                name: 'Strawberry Solutions BV',
                address1: 'Kernenergiestraat 19/M12',
                address2: '2610 Anvers, Belgique',
                companyNumber: 'Numéro d\'entreprise: BE 0793.919.660'
            },
            copyright: '© 2025 Strawberry Solutions BV. Tous droits réservés.',
            registered: 'Enregistrée en Belgique • Numéro d\'entreprise: BE 0793.919.660'
        },
        cookies: {
            title: 'Nous Respectons Votre Vie Privée',
            message: 'Nous utilisons des cookies pour améliorer votre expérience de navigation et analyser notre trafic. En cliquant sur "Tout Accepter", vous consentez à notre utilisation des cookies.',
            accept: 'Tout Accepter',
            reject: 'Tout Refuser',
            learnMore: 'En Savoir Plus'
        }
    }
}

export function getTranslations(language: Language): Translations {
    return translations[language]
}