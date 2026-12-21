/* =========================================================
   DANDOU Jenovi — Portfolio · data (FR / EN)
   Labs from sysadmin-lab, featured dossiers and side projects.
   ========================================================= */

const LAB_CATS = [
  {
    "id": "linux",
    "num": "01",
    "fr": "Administration Linux",
    "en": "Linux administration"
  },
  {
    "id": "windows",
    "num": "02",
    "fr": "Windows Server & Active Directory",
    "en": "Windows Server & Active Directory"
  },
  {
    "id": "reseaux",
    "num": "03",
    "fr": "Réseaux (LAN/WAN)",
    "en": "Networks (LAN/WAN)"
  },
  {
    "id": "parefeu",
    "num": "04",
    "fr": "Pare-feu, VPN & sécurité périmétrique",
    "en": "Firewall, VPN & perimeter security"
  },
  {
    "id": "supervision",
    "num": "05",
    "fr": "Supervision & journalisation",
    "en": "Monitoring & logging"
  },
  {
    "id": "sauvegarde",
    "num": "07",
    "fr": "Sauvegarde & plan de reprise",
    "en": "Backup & recovery"
  },
  {
    "id": "services",
    "num": "08",
    "fr": "Services réseau & applicatifs",
    "en": "Network & application services"
  },
  {
    "id": "identite",
    "num": "10",
    "fr": "Identité, annuaires & PKI",
    "en": "Identity, directories & PKI"
  },
  {
    "id": "defensive",
    "num": "11",
    "fr": "Cybersécurité défensive & SOC",
    "en": "Defensive security & SOC"
  },
  {
    "id": "intrusion",
    "num": "12",
    "fr": "Tests d'intrusion (lab éthique)",
    "en": "Penetration testing (ethical lab)"
  },
  {
    "id": "conteneurs",
    "num": "14",
    "fr": "Conteneurs & Kubernetes",
    "en": "Containers & Kubernetes"
  },
  {
    "id": "bdd",
    "num": "16",
    "fr": "Bases de données & données",
    "en": "Databases & data"
  }
];

const LABS = [
  {
    "cat": "linux",
    "slug": "01-linux/01-installation-de-debian-13-avec-partitionnement-lvm",
    "date": "2026-11-15",
    "title": {
      "fr": "Installer Debian 13 minimal avec partitionnement LVM",
      "en": "Install Debian 13 minimal with LVM partitioning"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/02-depot-apt-local-avec-apt-ftparchive-et-nginx",
    "date": "2026-11-15",
    "title": {
      "fr": "Dépôt APT local avec apt-ftparchive et Nginx",
      "en": "Local APT repository with apt-ftparchive and Nginx"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/03-configuration-reseau-avec-netplan-ip-fixe-passerelle-et-dns",
    "date": "2026-11-15",
    "title": {
      "fr": "Configuration réseau avec netplan : IP fixe, passerelle et DNS",
      "en": "Network configuration with netplan: static IP, gateway and DNS"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/04-planifier-des-taches-avec-cron-et-les-timers-systemd",
    "date": "2026-11-15",
    "title": {
      "fr": "Planifier des tâches avec cron et les timers systemd",
      "en": "Schedule tasks with cron and systemd timers"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/05-maitriser-journalctl-filtres-priorites-persistance-des-logs",
    "date": "2026-11-15",
    "title": {
      "fr": "Maîtriser journalctl : filtres, priorités, persistance des logs",
      "en": "Mastering journalctl: filters, priorities, log persistence"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/06-fuseau-horaire-et-synchronisation-ntp-avec-chrony",
    "date": "2026-11-19",
    "title": {
      "fr": "Configurer le fuseau horaire et la synchronisation NTP avec chrony",
      "en": "Configure timezone and NTP sync with chrony"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/07-personnaliser-le-shell-alias-prompt-bashrc-et-profils-par-ut",
    "date": "2026-11-30",
    "title": {
      "fr": "Personnaliser le shell : alias, prompt, .bashrc et profils",
      "en": "Customise the shell: aliases, prompt, .bashrc and profiles"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/38-mettre-en-place-selinux-ou-apparmor-sur-un-service-web-et-co",
    "date": "2026-11-30",
    "title": {
      "fr": "Mettre en place SELinux ou AppArmor sur un service web et corriger les refus",
      "en": "Set up SELinux or AppArmor on a web service and fix denials"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/48-creer-un-tableau-de-bord-d-etat-systeme-en-temps-reel-avec-u",
    "date": "2026-11-30",
    "title": {
      "fr": "Tableau de bord d'état système en temps réel avec un script et un serveur web léger",
      "en": "Real-time system status dashboard with a script and a lightweight web server"
    }
  },
  {
    "cat": "linux",
    "slug": "01-linux/50-configurer-rsyslog-pour-centraliser-les-logs-de-plusieurs-serveurs-linux",
    "date": "2026-12-12",
    "title": {
      "fr": "Configurer rsyslog pour centraliser les logs de plusieurs serveurs Linux",
      "en": "Configure rsyslog to centralise logs from several Linux servers"
    }
  },
  {
    "cat": "windows",
    "slug": "02-windows/51-installer-windows-server-2022-et-configurer-les-roles-de-base",
    "date": "2026-12-02",
    "title": {
      "fr": "Installer Windows Server 2022 et configurer les rôles de base",
      "en": "Install Windows Server 2022 and configure core roles"
    }
  },
  {
    "cat": "windows",
    "slug": "02-windows/60-installer-active-directory-avec-un-controleur-de-domaine-principal",
    "date": "2026-12-20",
    "title": {
      "fr": "Installer Active Directory avec un contrôleur de domaine principal",
      "en": "Deploy Active Directory with a primary domain controller"
    }
  },
  {
    "cat": "reseaux",
    "slug": "03-reseaux/03-configurer-le-routage-statique-entre-trois-routeurs",
    "date": "2026-11-15",
    "title": {
      "fr": "Configurer le routage statique entre trois routeurs",
      "en": "Configure static routing between three routers"
    }
  },
  {
    "cat": "reseaux",
    "slug": "03-reseaux/101-concevoir-un-plan-dadressage-ipv4-avec-vlsm-pour-une-entrepr",
    "date": "2026-12-20",
    "title": {
      "fr": "Concevoir un plan d'adressage IPv4 avec VLSM pour une entreprise de 4 sites",
      "en": "Design an IPv4 VLSM addressing plan for a 4-site company"
    }
  },
  {
    "cat": "parefeu",
    "slug": "04-pare-feu-vpn/151-installer-pfsense-en-vm-avec-interfaces-wan-lan-et-dmz",
    "date": "2026-12-21",
    "title": {
      "fr": "Installer pfSense en VM avec interfaces WAN, LAN et DMZ",
      "en": "Install pfSense in a VM with WAN, LAN and DMZ interfaces"
    }
  },
  {
    "cat": "parefeu",
    "slug": "04-pare-feu-vpn/163-deployer-un-vpn-wireguard-multi-sites-avec-routage",
    "date": "2026-12-01",
    "title": {
      "fr": "Déployer un VPN WireGuard multi-sites avec routage",
      "en": "Deploy a multi-site WireGuard VPN with routing"
    }
  },
  {
    "cat": "supervision",
    "slug": "05-supervision/201-installer-zabbix-server-et-superviser-un-premier-hote-linux",
    "date": "2026-12-20",
    "title": {
      "fr": "Installer Zabbix server et superviser un premier hôte Linux",
      "en": "Install Zabbix server and monitor a first Linux host"
    }
  },
  {
    "cat": "supervision",
    "slug": "05-supervision/215-mettre-en-place-prometheus-et-node-exporter-sur-plusieurs-serveurs",
    "date": "2026-12-12",
    "title": {
      "fr": "Mettre en place Prometheus et node_exporter sur plusieurs serveurs",
      "en": "Set up Prometheus and node_exporter across several servers"
    }
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/18-serveur-nas-openmediavault-avec-comptes-et-quotas",
    "date": "2026-11-17",
    "title": {
      "fr": "Mettre en place un serveur NAS (OpenMediaVault) pour les sauvegardes",
      "en": "Set up a NAS server (OpenMediaVault) for backups"
    }
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/314-mettre-en-place-restic-ou-borgbackup-avec-deduplication",
    "date": "2026-12-01",
    "title": {
      "fr": "Mettre en place Restic ou BorgBackup avec déduplication et chiffrement",
      "en": "Set up Restic or BorgBackup with deduplication and encryption"
    }
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/338-cluster-web-haute-disponibilite-keepalived-haproxy",
    "date": "2026-12-01",
    "title": {
      "fr": "Construire un cluster web haute disponibilité avec Keepalived et HAProxy",
      "en": "Build a high-availability web cluster with Keepalived and HAProxy"
    }
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/01-serveur-dns-local-avec-bind9-zones-directe-et-inverse",
    "date": "2026-11-15",
    "title": {
      "fr": "Serveur DNS local avec Bind9 : zones directe et inverse",
      "en": "Local DNS server with Bind9: forward and reverse zones"
    }
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/08-mettre-en-place-un-serveur-ntp-pour-tout-le-reseau",
    "date": "2026-11-15",
    "title": {
      "fr": "Mettre en place un serveur NTP pour tout le réseau",
      "en": "Set up an NTP server for the whole network"
    }
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/354-installer-nginx-et-configurer-un-site-statique-avec-https",
    "date": "2026-11-18",
    "title": {
      "fr": "Installer Nginx et configurer un site statique avec HTTPS",
      "en": "Install Nginx and configure a static site with HTTPS"
    }
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/75-serveur-de-base-de-donnees-mariadb-avec-replication",
    "date": "2026-11-15",
    "title": {
      "fr": "Mettre en place un serveur MariaDB avec réplication",
      "en": "Set up a MariaDB server with replication"
    }
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/04-creer-sa-propre-autorite-de-certification-avec-openssl",
    "date": "2026-11-15",
    "title": {
      "fr": "Créer sa propre autorité de certification avec OpenSSL",
      "en": "Create your own certificate authority with OpenSSL"
    }
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/465-802-1x-filaire-avec-freeradius-et-ldap",
    "date": "2026-11-27",
    "title": {
      "fr": "Mettre en place du 802.1X filaire avec FreeRADIUS et LDAP",
      "en": "Deploy wired 802.1X with FreeRADIUS and LDAP"
    }
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/471-mettre-en-place-un-pki-a-deux-niveaux-racine-hors-ligne-intermediaire-en-ligne",
    "date": "2026-12-01",
    "title": {
      "fr": "Mettre en place un PKI à deux niveaux (racine hors ligne, intermédiaire en ligne)",
      "en": "Build a two-tier PKI (offline root, online intermediate)"
    }
  },
  {
    "cat": "defensive",
    "slug": "11-cybersecurite-defensive/514-mettre-en-place-suricata-avec-regles-personnalisees",
    "date": "2026-12-17",
    "title": {
      "fr": "Mettre en place Suricata avec règles personnalisées",
      "en": "Deploy Suricata with custom rules"
    }
  },
  {
    "cat": "defensive",
    "slug": "11-cybersecurite-defensive/515-mettre-en-place-zeek-pour-analyser-le-trafic-reseau",
    "date": "2026-12-18",
    "title": {
      "fr": "Mettre en place Zeek pour analyser le trafic réseau",
      "en": "Deploy Zeek to analyse network traffic"
    }
  },
  {
    "cat": "intrusion",
    "slug": "12-tests-intrusion/554-attaque-csrf-sur-application-de-test-et-correction",
    "date": "2026-11-22",
    "title": {
      "fr": "Réaliser une attaque CSRF sur une application de test et la corriger",
      "en": "Run a CSRF attack on a test app and fix it"
    }
  },
  {
    "cat": "intrusion",
    "slug": "12-tests-intrusion/561-test-dintrusion-sur-juice-shop",
    "date": "2026-11-30",
    "title": {
      "fr": "Test d'intrusion complet sur Juice Shop",
      "en": "Full penetration test on Juice Shop"
    }
  },
  {
    "cat": "conteneurs",
    "slug": "14-conteneurs-kubernetes/01-installer-docker-et-executer-ses-premiers-conteneurs",
    "date": "2026-12-21",
    "title": {
      "fr": "Installer Docker et exécuter ses premiers conteneurs",
      "en": "Install Docker and run your first containers"
    }
  },
  {
    "cat": "bdd",
    "slug": "16-bases-de-donnees/01-postgresql-premiere-base-avec-des-tables-liees",
    "date": "2026-11-15",
    "title": {
      "fr": "PostgreSQL : première base avec des tables liées",
      "en": "PostgreSQL: first database with related tables"
    }
  },
  {
    "cat": "bdd",
    "slug": "16-bases-de-donnees/74-mettre-en-place-une-procedure-de-migration-de-schema-de-base",
    "date": "2026-11-15",
    "title": {
      "fr": "Migration de schéma de base de données sans interruption",
      "en": "Zero-downtime database schema migration"
    }
  }
];

const DOSSIERS = [
  {
    "id": "pfsense",
    "cat": "parefeu",
    "year": "2026",
    "title": {
      "fr": "pfSense WAN / LAN / DMZ",
      "en": "pfSense WAN / LAN / DMZ"
    },
    "tagline": {
      "fr": "Une VM pare-feu à trois interfaces, chacune sur son réseau séparé.",
      "en": "One firewall VM with three interfaces, each on its own separate network."
    },
    "proof": {
      "fr": "100 règles chargées · WebGUI 200 · SSH actif",
      "en": "100 rules loaded · WebGUI 200 · SSH active"
    },
    "stack": [
      "pfSense",
      "QEMU/KVM",
      "FreeBSD"
    ],
    "img": "assets/img/labs/pfsense.webp",
    "alt": {
      "fr": "Schéma d'architecture pfSense avec WAN, LAN et DMZ",
      "en": "pfSense architecture diagram with WAN, LAN and DMZ"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/04-pare-feu-vpn/151-installer-pfsense-en-vm-avec-interfaces-wan-lan-et-dmz"
  },
  {
    "id": "ad",
    "cat": "windows",
    "year": "2026",
    "title": {
      "fr": "Active Directory — entreprise.lab",
      "en": "Active Directory — entreprise.lab"
    },
    "tagline": {
      "fr": "Une forêt, deux sites, six machines jointes et une PKI interne.",
      "en": "One forest, two sites, six joined machines and an internal PKI."
    },
    "proof": {
      "fr": "12 OU · 3 GPO · LDAPS 636 vérifié",
      "en": "12 OUs · 3 GPOs · LDAPS 636 verified"
    },
    "stack": [
      "Windows Server 2022",
      "AD DS",
      "PKI AD CS",
      "GPO"
    ],
    "img": "assets/img/labs/ad.webp",
    "alt": {
      "fr": "Schéma de l'architecture Active Directory entreprise.lab",
      "en": "entreprise.lab Active Directory architecture diagram"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/02-windows/60-installer-active-directory-avec-un-controleur-de-domaine-principal"
  },
  {
    "id": "pki",
    "cat": "identite",
    "year": "2026",
    "title": {
      "fr": "PKI à deux niveaux",
      "en": "Two-tier PKI"
    },
    "tagline": {
      "fr": "Une racine hors ligne, une intermédiaire en ligne, des certificats vérifiés.",
      "en": "Offline root, online intermediate, verified certificates."
    },
    "proof": {
      "fr": "OpenSSL 3.0 · CRL · révocation testée",
      "en": "OpenSSL 3.0 · CRL · revocation tested"
    },
    "stack": [
      "OpenSSL",
      "Nginx",
      "Ubuntu"
    ],
    "img": "assets/img/labs/pki.webp",
    "alt": {
      "fr": "Schéma d'une PKI à deux niveaux avec racine hors ligne et AC intermédiaire",
      "en": "Two-tier PKI diagram with offline root and intermediate CA"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/10-identite-pki/471-mettre-en-place-un-pki-a-deux-niveaux-racine-hors-ligne-intermediaire-en-ligne"
  },
  {
    "id": "suricata",
    "cat": "defensive",
    "year": "2026",
    "title": {
      "fr": "Détection avec Suricata",
      "en": "Detection with Suricata"
    },
    "tagline": {
      "fr": "Cinq règles maison, du trafic généré, sept alertes attendues et obtenues.",
      "en": "Five custom rules, generated traffic, seven expected alerts and seven caught."
    },
    "proof": {
      "fr": "7 alertes / 7 · 5 378 paquets · 0 perte",
      "en": "7 alerts / 7 · 5,378 packets · 0 drops"
    },
    "stack": [
      "Suricata",
      "Zeek",
      "tcpdump",
      "jq"
    ],
    "img": "assets/img/labs/suricata.webp",
    "alt": {
      "fr": "Journal d'alertes Suricata affichant les sept alertes de la campagne de test",
      "en": "Suricata alert log showing the seven alerts from the test campaign"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/11-cybersecurite-defensive/514-mettre-en-place-suricata-avec-regles-personnalisees"
  },
  {
    "id": "zabbix",
    "cat": "supervision",
    "year": "2026",
    "title": {
      "fr": "Supervision avec Zabbix",
      "en": "Monitoring with Zabbix"
    },
    "tagline": {
      "fr": "Un serveur Zabbix 7.0, un hôte Debian enrôlé, 105 items remontés.",
      "en": "A Zabbix 7.0 server, one enrolled Debian host, 105 items reporting."
    },
    "proof": {
      "fr": "105 items actifs · API 7.0.22 · HTTP 200",
      "en": "105 active items · API 7.0.22 · HTTP 200"
    },
    "stack": [
      "Zabbix",
      "MariaDB",
      "Apache",
      "Debian 13"
    ],
    "img": "assets/img/labs/zabbix.webp",
    "alt": {
      "fr": "Capture du tableau de bord Zabbix 7.0.22 après connexion",
      "en": "Screenshot of the Zabbix 7.0.22 dashboard after sign-in"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/05-supervision/201-installer-zabbix-server-et-superviser-un-premier-hote-linux"
  },
  {
    "id": "ha",
    "cat": "sauvegarde",
    "year": "2026",
    "title": {
      "fr": "Cluster web haute disponibilité",
      "en": "High-availability web cluster"
    },
    "tagline": {
      "fr": "Deux répartiteurs, deux serveurs web, une VIP qui bascule toute seule.",
      "en": "Two load balancers, two web servers, one VIP that fails over on its own."
    },
    "proof": {
      "fr": "150 / 150 requêtes pendant la bascule · VIP .100",
      "en": "150 / 150 requests during failover · VIP .100"
    },
    "stack": [
      "Keepalived",
      "HAProxy",
      "Nginx",
      "Ubuntu"
    ],
    "img": "assets/img/labs/ha.webp",
    "alt": {
      "fr": "Schéma du cluster web Keepalived et HAProxy avec deux serveurs web",
      "en": "Keepalived and HAProxy web cluster diagram with two web servers"
    },
    "url": "https://github.com/jenov-i/sysadmin-lab/tree/main/07-sauvegarde/338-cluster-web-haute-disponibilite-keepalived-haproxy"
  }
];

const PROJECTS = [
  {
    "id": "netcalc",
    "year": "2026",
    "cat": "net",
    "featured": true,
    "demo": "labs/netcalc/",
    "title": {
      "fr": "NetCalc — calculateur CIDR & planificateur VLSM",
      "en": "NetCalc — CIDR calculator & VLSM planner"
    },
    "tagline": {
      "fr": "Un outil réseau complet, exécuté entièrement dans le navigateur.",
      "en": "A complete network tool, running entirely in the browser."
    },
    "context": {
      "fr": "Préparer un plan d’adressage à la main est lent et source d’erreurs. NetCalc réunit un calculateur CIDR, un planificateur VLSM et un convertisseur de masques dans une interface unique, sans serveur ni dépendance.",
      "en": "Preparing an addressing plan by hand is slow and error-prone. NetCalc brings a CIDR calculator, a VLSM planner and a mask converter into a single interface, with no server and no dependency."
    },
    "bullets": {
      "fr": [
        "Calculateur CIDR : adresse réseau, broadcast, masque, wildcard, plage utile et nombre d’hôtes.",
        "Décomposition binaire de l’adresse et du masque, avec distinction visuelle des bits réseau et hôte.",
        "Planificateur VLSM : tri décroissant des besoins, blocs alignés et contrôle du débordement.",
        "Détection du type d’adresse (privée, publique, loopback, CGNAT, multicast…) et cas particuliers /31 et /32.",
        "Convertisseur masque ↔ préfixe et formats décimaux, hexadécimaux et binaires d’une IPv4.",
        "Copie du rapport CIDR et export CSV du plan d’adressage, interface bilingue FR/EN."
      ],
      "en": [
        "CIDR calculator: network address, broadcast, mask, wildcard, usable range and host count.",
        "Binary breakdown of address and mask, with network and host bits visually distinguished.",
        "VLSM planner: largest-first sorting, aligned blocks and overflow checks.",
        "Address type detection (private, public, loopback, CGNAT, multicast…) plus /31 and /32 edge cases.",
        "Mask ↔ prefix converter and decimal, hexadecimal and binary IPv4 formats.",
        "Copy the CIDR report and export the addressing plan as CSV, with a bilingual FR/EN UI."
      ]
    },
    "result": {
      "fr": "Outil autonome et testé : un plan VLSM de six sous-réseaux est calculé et exporté en un clic, sans donner d’adresse de chevauchement.",
      "en": "Standalone, tested tool: a six-subnet VLSM plan is computed and exported in one click, with no overlapping addresses."
    },
    "stack": [
      "JavaScript",
      "HTML",
      "CSS",
      "IPv4",
      "VLSM"
    ]
  },
  {
    "id": "loba",
    "year": "2026",
    "cat": "dev",
    "title": {
      "fr": "LOBA — messagerie auto-hébergée",
      "en": "LOBA — self-hosted messaging"
    },
    "tagline": {
      "fr": "Un clone minimaliste de WhatsApp Web, avec appels WebRTC.",
      "en": "A minimalist WhatsApp Web clone, with WebRTC calls."
    },
    "context": {
      "fr": "LOBA regroupe messagerie, partage de fichiers et appels pair-à-pair dans une application auto-hébergée : signalisation Socket.IO, appels PeerJS et stockage compatible S3.",
      "en": "LOBA brings messaging, file sharing and peer-to-peer calls into one self-hosted app: Socket.IO signalling, PeerJS calls and S3-compatible storage."
    },
    "bullets": {
      "fr": [
        "Signalisation Socket.IO et connexions WebRTC PeerJS entre navigateurs.",
        "Comptes, conversations et messages persistés dans PostgreSQL.",
        "Stockage des fichiers via MinIO (API compatible S3).",
        "Interface de messagerie inspirée de WhatsApp Web, en JavaScript vanilla."
      ],
      "en": [
        "Socket.IO signalling and PeerJS WebRTC connections between browsers.",
        "Accounts, conversations and messages stored in PostgreSQL.",
        "File storage through MinIO (S3-compatible API).",
        "Messaging UI inspired by WhatsApp Web, in vanilla JavaScript."
      ]
    },
    "result": {
      "fr": "Messagerie et appels peer-to-peer fonctionnels entre deux navigateurs, le tout auto-hébergé.",
      "en": "Messaging and peer-to-peer calls working between two browsers, fully self-hosted."
    },
    "stack": [
      "Node.js",
      "Socket.IO",
      "PeerJS",
      "PostgreSQL",
      "MinIO"
    ],
    "repo": "https://github.com/jenov-i/loba"
  },
  {
    "id": "pme-soc",
    "year": "2026",
    "cat": "sec",
    "featured": true,
    "title": {
      "fr": "Architecture réseau sécurisée pour PME",
      "en": "Secure network architecture for an SME"
    },
    "tagline": {
      "fr": "pfSense, Zabbix, Graylog, Suricata — un SOC miniature pour une PME.",
      "en": "pfSense, Zabbix, Graylog, Suricata — a miniature SOC for an SME."
    },
    "context": {
      "fr": "Lab VMware simulant une PME : segmentation, filtrage, supervision et détection d’intrusion sur une chaîne complète, du pare-feu au tableau de bord.",
      "en": "VMware lab simulating an SME: segmentation, filtering, monitoring and intrusion detection across a complete chain, from firewall to dashboard."
    },
    "bullets": {
      "fr": [
        "Conception du plan d’adressage et segmentation VLAN (LAN, DMZ, administration).",
        "Déploiement de pfSense en passerelle/pare-feu avec règles de filtrage et NAT.",
        "Supervision des hôtes et services avec Zabbix (agents + SNMP).",
        "Centralisation des logs et création de tableaux de bord dans Graylog.",
        "Déploiement de Suricata en IDS et scénarios d’attaque pour valider la détection."
      ],
      "en": [
        "Designed the IP addressing plan and VLAN segmentation (LAN, DMZ, management).",
        "Deployed pfSense as gateway/firewall with filtering rules and NAT.",
        "Monitored hosts and services with Zabbix (agents + SNMP).",
        "Centralised logs and built dashboards in Graylog.",
        "Deployed Suricata as an IDS and ran attack scenarios to validate detection."
      ]
    },
    "result": {
      "fr": "Chaîne complète opérationnelle : une attaque simulée génère une alerte Suricata, un log Graylog et une notification Zabbix.",
      "en": "Full chain operational: a simulated attack raises a Suricata alert, a Graylog entry and a Zabbix notification."
    },
    "stack": [
      "VMware",
      "pfSense",
      "Zabbix",
      "Graylog",
      "Suricata",
      "Debian",
      "VLAN"
    ]
  },
  {
    "id": "ad-multisite",
    "year": "2026",
    "cat": "sys",
    "featured": true,
    "title": {
      "fr": "Active Directory multi-sites — Brazzaville / Ouesso",
      "en": "Multi-site Active Directory — Brazzaville / Ouesso"
    },
    "tagline": {
      "fr": "Deux sites, un annuaire, des réplications maîtrisées.",
      "en": "Two sites, one directory, controlled replication."
    },
    "context": {
      "fr": "Déploiement Windows Server 2022 : deux sites reliés, annuaire centralisé, tolérance aux pannes et délégations documentées.",
      "en": "Windows Server 2022 deployment: two connected sites, centralised directory, fault tolerance and documented delegations."
    },
    "bullets": {
      "fr": [
        "Installation et promotion de contrôleurs de domaine sur Windows Server 2022.",
        "Création des sites et sous-réseaux AD, contrôle des réplications.",
        "Mise en place de DFS pour la disponibilité des partages.",
        "Attribution et vérification des rôles FSMO.",
        "Automatisation de la création de comptes et groupes via PowerShell.",
        "Documentation complète : schémas, procédures d’exploitation, plan de reprise."
      ],
      "en": [
        "Installed and promoted domain controllers on Windows Server 2022.",
        "Created AD sites and subnets, verified replication health.",
        "Set up DFS for share availability.",
        "Assigned and verified FSMO roles.",
        "Automated user and group creation with PowerShell.",
        "Full documentation: diagrams, operating procedures, recovery plan."
      ]
    },
    "result": {
      "fr": "Annuaire centralisé fonctionnel sur les deux sites, réplication validée et procédures réutilisables.",
      "en": "Centralised directory working across both sites, replication validated and reusable procedures."
    },
    "stack": [
      "Windows Server 2022",
      "AD DS",
      "DNS",
      "DFS",
      "FSMO",
      "PowerShell",
      "VMware"
    ]
  },
  {
    "id": "zabbix",
    "year": "2026",
    "cat": "sec",
    "featured": false,
    "title": {
      "fr": "Supervision Zabbix multi-sites",
      "en": "Multi-site Zabbix monitoring"
    },
    "tagline": {
      "fr": "SNMP v2c/v3, proxys distants et alertes e-mail/Telegram.",
      "en": "SNMP v2c/v3, remote proxies and e-mail/Telegram alerts."
    },
    "context": {
      "fr": "Supervision centralisée d’un parc réparti sur plusieurs sites, avec des remontées d’alertes réellement exploitables.",
      "en": "Centralised monitoring of a fleet spread over several sites, with alerts that are actually actionable."
    },
    "bullets": {
      "fr": [
        "Installation du serveur Zabbix et de proxys pour les sites distants.",
        "Supervision via agents et SNMP v2c/v3 (serveurs et équipements réseau).",
        "Création de templates, triggers et dashboards par service.",
        "Notifications e-mail et Telegram, avec tests de déclenchement.",
        "Documentation de la procédure d’ajout d’un nouvel hôte."
      ],
      "en": [
        "Installed the Zabbix server and proxies for remote sites.",
        "Monitored via agents and SNMP v2c/v3 (servers and network equipment).",
        "Built templates, triggers and per-service dashboards.",
        "Configured e-mail and Telegram notifications, with trigger tests.",
        "Documented the procedure for onboarding a new host."
      ]
    },
    "result": {
      "fr": "Vue unifiée du parc, alertes testées de bout en bout et onboarding reproductible.",
      "en": "Unified view of the fleet, end-to-end tested alerts and repeatable onboarding."
    },
    "stack": [
      "Zabbix",
      "SNMP v2c/v3",
      "Linux",
      "Telegram API",
      "VMware"
    ]
  },
  {
    "id": "ldap-radius",
    "year": "2025",
    "cat": "sec",
    "featured": true,
    "title": {
      "fr": "Authentification centralisée LDAP / RADIUS & Wi-Fi 802.1X",
      "en": "Centralised LDAP / RADIUS authentication & 802.1X Wi-Fi"
    },
    "tagline": {
      "fr": "Un annuaire, un contrôle d’accès, un Wi-Fi qui ne laisse pas passer n’importe qui.",
      "en": "One directory, one access control, a Wi-Fi network that does not let just anyone in."
    },
    "context": {
      "fr": "Projet académique ESGAE : centraliser les identités et authentifier les accès Wi-Fi via 802.1X, du serveur jusqu’au poste client.",
      "en": "ESGAE academic project: centralise identities and authenticate Wi-Fi access through 802.1X, from server to client."
    },
    "bullets": {
      "fr": [
        "Serveur Ubuntu avec OpenLDAP comme annuaire central.",
        "FreeRADIUS connecté à l’annuaire pour l’authentification.",
        "pfSense et switches configurés pour le VLAN d’accès et le 802.1X.",
        "Tests d’authentification avec clients Wi-Fi et comptes de test.",
        "Documentation de l’architecture et des procédures."
      ],
      "en": [
        "Ubuntu server with OpenLDAP as the central directory.",
        "FreeRADIUS connected to the directory for authentication.",
        "pfSense and switches configured for the access VLAN and 802.1X.",
        "Authentication tests with Wi-Fi clients and test accounts.",
        "Documented the architecture and operating procedures."
      ]
    },
    "result": {
      "fr": "Authentification 802.1X validée : seuls les comptes de l’annuaire accèdent au réseau Wi-Fi.",
      "en": "802.1X authentication validated: only directory accounts can join the Wi-Fi network."
    },
    "stack": [
      "OpenLDAP",
      "FreeRADIUS",
      "pfSense",
      "Ubuntu",
      "802.1X",
      "VMware"
    ]
  },
  {
    "id": "bacula",
    "year": "2025",
    "cat": "sys",
    "featured": true,
    "title": {
      "fr": "Sauvegarde et restauration — Bacula + NAS",
      "en": "Backup and restore — Bacula + NAS"
    },
    "tagline": {
      "fr": "Une politique de sauvegarde testée, pas seulement configurée.",
      "en": "A backup policy that is tested, not just configured."
    },
    "context": {
      "fr": "Projet de soutenance de licence : concevoir une chaîne de sauvegarde fiable vers un NAS, puis prouver que la restauration fonctionne.",
      "en": "Bachelor’s thesis project: design a reliable backup chain to a NAS, then prove that restore actually works."
    },
    "bullets": {
      "fr": [
        "Architecture Bacula Director / Storage Daemon / File Daemon sur machines virtuelles.",
        "Définition des jobs, pools, volumes et calendriers de rétention.",
        "Stockage des sauvegardes sur NAS et contrôle de l’espace.",
        "Tests de restauration complète et sélective, documentés.",
        "Rédaction du rapport technique de soutenance."
      ],
      "en": [
        "Bacula Director / Storage Daemon / File Daemon architecture on virtual machines.",
        "Defined jobs, pools, volumes and retention schedules.",
        "Stored backups on a NAS and monitored capacity.",
        "Documented full and selective restore tests.",
        "Wrote the technical thesis report."
      ]
    },
    "result": {
      "fr": "Restaurations complètes et sélectives validées ; rapport et procédures remis.",
      "en": "Full and selective restores validated; report and procedures delivered."
    },
    "stack": [
      "Bacula",
      "NAS",
      "Linux",
      "VMware",
      "Bash"
    ]
  },
  {
    "id": "nagios",
    "year": "2026",
    "cat": "sec",
    "featured": false,
    "title": {
      "fr": "Supervision Nagios Core + notifications Telegram",
      "en": "Nagios Core monitoring + Telegram alerts"
    },
    "tagline": {
      "fr": "Projet de groupe M1 : superviser, alerter, prouver.",
      "en": "MSc group project: monitor, alert, prove."
    },
    "context": {
      "fr": "Projet de groupe en Master 1 sur Ubuntu 24.04 : supervision d’hôtes et de services avec alertes Telegram, livré sous forme de tutoriel reproductible.",
      "en": "MSc group project on Ubuntu 24.04: host and service monitoring with Telegram alerts, delivered as a reproducible tutorial."
    },
    "bullets": {
      "fr": [
        "Installation et configuration de Nagios Core sur Ubuntu 24.04.",
        "Définition d’hôtes, commandes et services personnalisés.",
        "Intégration des notifications Telegram via bot et script.",
        "Scénarios de panne pour valider les alertes.",
        "Rédaction d’un rapport-tutoriel complet."
      ],
      "en": [
        "Installed and configured Nagios Core on Ubuntu 24.04.",
        "Defined hosts, commands and custom services.",
        "Integrated Telegram notifications through a bot and script.",
        "Ran failure scenarios to validate alerts.",
        "Wrote a complete tutorial-style report."
      ]
    },
    "result": {
      "fr": "Alertes fonctionnelles sur incidents simulés et tutoriel complet pour reproduire l’installation.",
      "en": "Working alerts on simulated incidents and a complete tutorial to reproduce the setup."
    },
    "stack": [
      "Nagios Core",
      "Ubuntu 24.04",
      "Telegram",
      "Bash"
    ]
  },
  {
    "id": "postfix",
    "year": "2026",
    "cat": "sys",
    "featured": false,
    "title": {
      "fr": "Serveur de messagerie Postfix / Dovecot",
      "en": "Postfix / Dovecot mail server"
    },
    "tagline": {
      "fr": "SMTP, IMAP, anti-spam et antivirus — un serveur mail complet.",
      "en": "SMTP, IMAP, anti-spam and antivirus — a complete mail server."
    },
    "context": {
      "fr": "Lab de messagerie auto-hébergée : transport, stockage, filtrage et résolution DNS interne.",
      "en": "Self-hosted mail lab: transport, storage, filtering and internal DNS resolution."
    },
    "bullets": {
      "fr": [
        "Postfix pour le SMTP et Dovecot pour IMAP/POP3.",
        "Filtrage SpamAssassin et analyse antivirus ClamAV.",
        "Bind9 pour la résolution interne et les enregistrements MX.",
        "Tests d’envoi/réception et analyse des logs.",
        "Sécurisation des accès et authentification des utilisateurs."
      ],
      "en": [
        "Postfix for SMTP and Dovecot for IMAP/POP3.",
        "SpamAssassin filtering and ClamAV antivirus scanning.",
        "Bind9 for internal resolution and MX records.",
        "Send/receive tests and log analysis.",
        "Secured access and user authentication."
      ]
    },
    "result": {
      "fr": "Messagerie opérationnelle en interne, avec filtrage anti-spam/antivirus et DNS maîtrisé.",
      "en": "Internal mail service operational, with anti-spam/antivirus filtering and controlled DNS."
    },
    "stack": [
      "Postfix",
      "Dovecot",
      "SpamAssassin",
      "ClamAV",
      "Bind9",
      "Debian"
    ]
  },
  {
    "id": "voip",
    "year": "2026",
    "cat": "net",
    "featured": false,
    "title": {
      "fr": "Téléphonie IP — Kamailio, Asterisk & Linphone",
      "en": "IP telephony — Kamailio, Asterisk & Linphone"
    },
    "tagline": {
      "fr": "Enregistrement SIP, appels internes et plan de numérotation.",
      "en": "SIP registration, internal calls and dial plan."
    },
    "context": {
      "fr": "Lab VoIP complet : proxy SIP, serveur de communications et clients logiciels sur machines virtuelles VMware.",
      "en": "Complete VoIP lab: SIP proxy, communications server and softphones on VMware virtual machines."
    },
    "bullets": {
      "fr": [
        "Kamailio en proxy/registrar SIP et Asterisk en serveur de communication.",
        "Configuration des extensions, du plan de numérotation et des routes.",
        "Bind9 pour la résolution des noms de domaine SIP.",
        "Tests d’appels entre clients Linphone et analyse des traces SIP."
      ],
      "en": [
        "Kamailio as SIP proxy/registrar and Asterisk as communications server.",
        "Configured extensions, dial plan and routes.",
        "Bind9 for SIP domain name resolution.",
        "Tested calls between Linphone clients and analysed SIP traces."
      ]
    },
    "result": {
      "fr": "Appels internes fonctionnels entre clients SIP, avec enregistrement et routage maîtrisés.",
      "en": "Internal calls working between SIP clients, with controlled registration and routing."
    },
    "stack": [
      "Kamailio",
      "Asterisk",
      "Bind9",
      "Linphone",
      "VMware"
    ]
  },
  {
    "id": "novnc",
    "year": "2026",
    "cat": "sys",
    "featured": false,
    "title": {
      "fr": "LibreOffice streamé dans le navigateur",
      "en": "LibreOffice streamed to the browser"
    },
    "tagline": {
      "fr": "Docker, X11 et noVNC — une application de bureau accessible en HTTP.",
      "en": "Docker, X11 and noVNC — a desktop application available over HTTP."
    },
    "context": {
      "fr": "Répondre à un besoin de poste de travail applicatif sans installer LibreOffice sur chaque machine.",
      "en": "Address a need for an application workspace without installing LibreOffice on every machine."
    },
    "bullets": {
      "fr": [
        "Conteneur Docker avec environnement X11 virtuel.",
        "Publication de LibreOffice via noVNC, accessible au navigateur.",
        "Gestion des volumes, des sessions et des accès réseau.",
        "Tests d’accès multi-clients et documentation de déploiement."
      ],
      "en": [
        "Docker container with a virtual X11 environment.",
        "Published LibreOffice through noVNC, reachable from a browser.",
        "Managed volumes, sessions and network access.",
        "Multi-client access tests and deployment documentation."
      ]
    },
    "result": {
      "fr": "Suite bureautique accessible depuis un simple navigateur, sans installation locale.",
      "en": "Office suite available from any browser, with no local installation."
    },
    "stack": [
      "Docker",
      "X11",
      "noVNC",
      "LibreOffice",
      "Linux"
    ]
  },
  {
    "id": "dvwa",
    "year": "2026",
    "cat": "sec",
    "featured": false,
    "title": {
      "fr": "Sécurité web — attaques et remédiation",
      "en": "Web security — attacks and remediation"
    },
    "tagline": {
      "fr": "DVWA, OWASP ZAP : comprendre la faille pour mieux la corriger.",
      "en": "DVWA, OWASP ZAP: understand the flaw to fix it properly."
    },
    "context": {
      "fr": "Travaux pratiques offensifs et défensifs sur une application vulnérable, avec analyse automatisée et manuelle.",
      "en": "Offensive and defensive hands-on work on a vulnerable application, with automated and manual analysis."
    },
    "bullets": {
      "fr": [
        "Exploitation d’injections SQL et de failles CSRF dans DVWA.",
        "Étude de contournement de CSP et de contrôles côté client.",
        "Scan et analyse avec OWASP ZAP.",
        "Rédaction des remédiations : validation, en-têtes, gestion de session."
      ],
      "en": [
        "Exploited SQL injection and CSRF flaws in DVWA.",
        "Studied CSP bypass and client-side control weaknesses.",
        "Scanned and analysed with OWASP ZAP.",
        "Wrote remediation notes: validation, headers, session handling."
      ]
    },
    "result": {
      "fr": "Scénarios d’attaque reproduits et mesures de correction documentées.",
      "en": "Attack scenarios reproduced and remediation measures documented."
    },
    "stack": [
      "DVWA",
      "OWASP ZAP",
      "SQL",
      "HTTP",
      "Linux"
    ]
  },
  {
    "id": "api-rest",
    "year": "2026",
    "cat": "dev",
    "featured": false,
    "title": {
      "fr": "API REST Node.js / MongoDB documentée",
      "en": "Documented Node.js / MongoDB REST API"
    },
    "tagline": {
      "fr": "CRUD, Swagger et déploiement réel sur VM.",
      "en": "CRUD, Swagger and real deployment on a VM."
    },
    "context": {
      "fr": "Construire une API complète, la documenter et la faire tourner sur une machine virtuelle, pas seulement en local.",
      "en": "Build a complete API, document it and run it on a virtual machine — not just locally."
    },
    "bullets": {
      "fr": [
        "API Express avec modèles Mongoose et validation des données.",
        "Documentation Swagger exposée et testée.",
        "Déploiement sur VM, configuration réseau et débogage des accès.",
        "Tests des endpoints et gestion des erreurs."
      ],
      "en": [
        "Express API with Mongoose models and data validation.",
        "Swagger documentation exposed and tested.",
        "Deployed on a VM, configured networking and debugged access.",
        "Tested endpoints and handled errors."
      ]
    },
    "result": {
      "fr": "API déployée et documentée, consommable depuis un client externe.",
      "en": "Deployed and documented API, consumable from an external client."
    },
    "stack": [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Swagger",
      "VM"
    ]
  },
  {
    "id": "network-labs",
    "year": "2026",
    "cat": "net",
    "featured": false,
    "title": {
      "fr": "Labs réseau — OSPF, ACL & VPN IPSec",
      "en": "Network labs — OSPF, ACL & IPSec VPN"
    },
    "tagline": {
      "fr": "PNetLab et Packet Tracer pour simuler avant de déployer.",
      "en": "PNetLab and Packet Tracer to simulate before deploying."
    },
    "context": {
      "fr": "Série de labs pour consolider le routage, le filtrage et les tunnels site-à-site.",
      "en": "A series of labs to strengthen routing, filtering and site-to-site tunnels."
    },
    "bullets": {
      "fr": [
        "Topologies multi-routeurs avec OSPF et vérification des tables de routage.",
        "ACL pour segmenter et filtrer les flux.",
        "Tunnels IPSec site-à-site et tests de connectivité.",
        "Comparaison des comportements entre PNetLab et Packet Tracer."
      ],
      "en": [
        "Multi-router topologies with OSPF and routing table verification.",
        "ACLs to segment and filter traffic.",
        "Site-to-site IPSec tunnels and connectivity tests.",
        "Compared behaviour between PNetLab and Packet Tracer."
      ]
    },
    "result": {
      "fr": "Topologies fonctionnelles documentées, avec captures et vérifications de convergence.",
      "en": "Documented working topologies, with captures and convergence checks."
    },
    "stack": [
      "PNetLab",
      "Cisco Packet Tracer",
      "OSPF",
      "ACL",
      "IPSec"
    ]
  },
  {
    "id": "ollama",
    "year": "2026",
    "cat": "dev",
    "featured": false,
    "title": {
      "fr": "Assistant IA local avec Ollama",
      "en": "Local AI assistant with Ollama"
    },
    "tagline": {
      "fr": "qwen2.5-coder sur Debian 13, sans cloud.",
      "en": "qwen2.5-coder on Debian 13, without the cloud."
    },
    "context": {
      "fr": "Explorer l’IA locale : faire tourner un modèle de code sur une machine Debian et l’exposer via une interface maison.",
      "en": "Explore local AI: run a code model on a Debian machine and expose it through a home-made interface."
    },
    "bullets": {
      "fr": [
        "Installation d’Ollama et récupération du modèle qwen2.5-coder.",
        "Interface HTML maison connectée à l’API locale.",
        "Tests de génération de code et de compréhension de scripts.",
        "Mesure des limites matérielles et des temps de réponse."
      ],
      "en": [
        "Installed Ollama and pulled the qwen2.5-coder model.",
        "Home-made HTML interface connected to the local API.",
        "Tested code generation and script understanding.",
        "Measured hardware limits and response times."
      ]
    },
    "result": {
      "fr": "Assistant local opérationnel, utilisable hors ligne pour des tâches de code simples.",
      "en": "Working local assistant, usable offline for simple coding tasks."
    },
    "stack": [
      "Ollama",
      "qwen2.5-coder",
      "Debian 13",
      "HTML/JS"
    ]
  }
];
