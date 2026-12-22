/* =========================================================
   DANDOU Jenovi — Portfolio · data (FR / EN)
   Labs from sysadmin-lab and side projects.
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
    "level": "beginner",
    "title": {
      "fr": "Installer Debian 13 minimal avec partitionnement LVM",
      "en": "Install Debian 13 minimal with LVM partitioning"
    },
    "tagline": {
      "fr": "Debian 13 minimal, installé sans surveillance avec un découpage LVM pensé pour les services.",
      "en": "Minimal Debian 13, installed unattended with an LVM layout designed for services."
    },
    "context": {
      "fr": "Installer un serveur Debian 13 minimal avec /boot séparé et des volumes logiques dédiés à /, /var, /home et /tmp, pour qu'un disque plein n'immobilise ni le système ni les utilisateurs.",
      "en": "Install a minimal Debian 13 server with a separate /boot and dedicated logical volumes for /, /var, /home and /tmp, so a full disk cannot freeze the system or users."
    },
    "bullets": {
      "fr": [
        "Preseed complet : localisation, fuseau, partitionnement LVM et clé SSH.",
        "Création du PV, du groupe debian-vg et des cinq volumes logiques formatés en ext4.",
        "Vérification après redémarrage : montages, fstab, services et script de contrôle 9/9."
      ],
      "en": [
        "Full preseed: locale, timezone, LVM partitioning and SSH key.",
        "Created the PV, debian-vg volume group and five ext4 logical volumes.",
        "Post-reboot checks: mounts, fstab, services and a 9/9 verification script."
      ]
    },
    "result": {
      "fr": "Serveur Debian 13 opérationnel, schéma LVM vérifié et documenté avec captures réelles.",
      "en": "Working Debian 13 server with a verified, documented LVM layout and real screenshots."
    },
    "stack": [
      "Debian 13",
      "LVM",
      "Preseed",
      "QEMU/KVM",
      "GRUB"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/02-depot-apt-local-avec-apt-ftparchive-et-nginx",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Dépôt APT local avec apt-ftparchive et Nginx",
      "en": "Local APT repository with apt-ftparchive and Nginx"
    },
    "tagline": {
      "fr": "Un dépôt APT Debian interne, servi par Nginx et alimenté par un paquet maison.",
      "en": "An internal Debian APT repository served by Nginx and fed by a home-made package."
    },
    "context": {
      "fr": "Distribuer des paquets à des serveurs sans accès Internet via un dépôt APT local maîtrisé.",
      "en": "Distribute packages to servers without Internet access through a controlled local APT repository."
    },
    "bullets": {
      "fr": [
        "Récupération de paquets du miroir et index Packages généré avec apt-ftparchive.",
        "Publication HTTP par Nginx avec métadonnées Release cohérentes.",
        "Création d'un paquet lab-bienvenue avec dpkg-deb puis installation depuis le dépôt."
      ],
      "en": [
        "Fetched packages from the mirror and built the Packages index with apt-ftparchive.",
        "Published over HTTP with Nginx and consistent Release metadata.",
        "Built a lab-bienvenue package with dpkg-deb and installed it from the repository."
      ]
    },
    "result": {
      "fr": "Dépôt interne fonctionnel : les clients apt installent les paquets du miroir et le paquet local.",
      "en": "Working internal repository: apt clients install both mirror packages and the local package."
    },
    "stack": [
      "Debian",
      "APT",
      "dpkg-deb",
      "apt-ftparchive",
      "Nginx"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/03-configuration-reseau-avec-netplan-ip-fixe-passerelle-et-dns",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Configuration réseau avec netplan : IP fixe, passerelle et DNS",
      "en": "Network configuration with netplan: static IP, gateway and DNS"
    },
    "tagline": {
      "fr": "Une configuration réseau Debian qui survit au redémarrage : IP fixe, passerelle et DNS.",
      "en": "A Debian network configuration that survives reboot: static IP, gateway and DNS."
    },
    "context": {
      "fr": "Attribuer deux adresses à un serveur (DHCP pour la gestion, IP fixe pour le lab) avec passerelle et résolveur déclarés explicitement.",
      "en": "Give a server two addresses (DHCP for management, static IP for the lab) with explicit gateway and resolver."
    },
    "bullets": {
      "fr": [
        "Configuration netplan appliquée avec systemd-networkd.",
        "Service netplan-generate pour rejouer la configuration au démarrage.",
        "Nettoyage de /etc/network/interfaces et installation de systemd-resolved."
      ],
      "en": [
        "netplan configuration applied with systemd-networkd.",
        "netplan-generate service to replay the configuration at boot.",
        "Cleaned up /etc/network/interfaces and installed systemd-resolved."
      ]
    },
    "result": {
      "fr": "Adressage, passerelle et DNS vérifiés après un redémarrage complet.",
      "en": "Addressing, gateway and DNS verified after a full reboot."
    },
    "stack": [
      "Debian 13",
      "netplan",
      "systemd-networkd",
      "resolv.conf"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/04-planifier-des-taches-avec-cron-et-les-timers-systemd",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Planifier des tâches avec cron et les timers systemd",
      "en": "Schedule tasks with cron and systemd timers"
    },
    "tagline": {
      "fr": "La même sauvegarde de /etc planifiée avec cron puis avec un timer systemd.",
      "en": "The same /etc backup scheduled first with cron, then with a systemd timer."
    },
    "context": {
      "fr": "Comparer cron et les timers systemd sur une tâche réelle de sauvegarde de /etc.",
      "en": "Compare cron and systemd timers on a real /etc backup task."
    },
    "bullets": {
      "fr": [
        "Script de sauvegarde archivant /etc avec horodatage.",
        "Entrée cron dans /etc/cron.d et correction d'une erreur de syntaxe lue dans le journal.",
        "Service oneshot + timer OnCalendar, vérifiés avec list-timers et les journaux."
      ],
      "en": [
        "Backup script archiving /etc with a timestamp.",
        "Cron entry in /etc/cron.d and a syntax error diagnosed from the journal.",
        "Oneshot service + OnCalendar timer checked with list-timers and logs."
      ]
    },
    "result": {
      "fr": "Trois tâches exécutées et prouvées par les journaux ; les deux mécanismes comparés.",
      "en": "Three tasks executed and proven by logs; both mechanisms compared."
    },
    "stack": [
      "Debian 13",
      "cron",
      "systemd",
      "Bash"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/05-maitriser-journalctl-filtres-priorites-persistance-des-logs",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Maîtriser journalctl : filtres, priorités, persistance des logs",
      "en": "Mastering journalctl: filters, priorities, log persistence"
    },
    "tagline": {
      "fr": "Quinze commandes journalctl testées, du filtrage par priorité à la persistance des logs.",
      "en": "Fifteen tested journalctl commands, from priority filtering to log persistence."
    },
    "context": {
      "fr": "Savoir interroger le journal systemd pour de vrai : par unité, priorité, période, champ ou démarrage.",
      "en": "Learn to query the systemd journal for real: by unit, priority, period, field or boot."
    },
    "bullets": {
      "fr": [
        "Messages de test à trois priorités et exécution de 15 requêtes avec sorties réelles.",
        "Comparaison journal volatil (/run) et persistant (/var/log/journal).",
        "Bascule contrôlée entre les modes et vérification de la rétention au redémarrage."
      ],
      "en": [
        "Test messages at three priorities and 15 queries with real output.",
        "Compared volatile (/run) and persistent (/var/log/journal) journals.",
        "Controlled switch between modes and retention checked across reboot."
      ]
    },
    "result": {
      "fr": "Aide-mémoire de 15 commandes vérifiées, avec preuves de persistance.",
      "en": "A 15-command cheat sheet verified with persistence evidence."
    },
    "stack": [
      "systemd",
      "journalctl",
      "Debian 13"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/06-fuseau-horaire-et-synchronisation-ntp-avec-chrony",
    "date": "2026-11-19",
    "level": "beginner",
    "title": {
      "fr": "Configurer le fuseau horaire et la synchronisation NTP avec chrony",
      "en": "Configure timezone and NTP sync with chrony"
    },
    "tagline": {
      "fr": "Heure juste, fuseau correct et dérive réelle mesurée quand la synchronisation s'arrête.",
      "en": "Correct time and timezone, with real drift measured when synchronisation stops."
    },
    "context": {
      "fr": "Configurer NTP avec chrony et mesurer la dérive horaire d'un serveur privé de synchronisation.",
      "en": "Configure NTP with chrony and measure clock drift on a server without synchronisation."
    },
    "bullets": {
      "fr": [
        "Nom d'hôte et fuseau Africa/Brazzaville configurés.",
        "chrony synchronisé sur des sources NTP et dérive mesurée sur deux séries.",
        "Correction d'un décalage et vérification de la persistance après redémarrage."
      ],
      "en": [
        "Hostname and Africa/Brazzaville timezone configured.",
        "chrony synced to NTP sources and drift measured over two runs.",
        "Offset corrected and persistence verified after reboot."
      ]
    },
    "result": {
      "fr": "Dérive quantifiée et serveur à l'heure, configuration persistante vérifiée.",
      "en": "Quantified drift, server on time, persistent configuration verified."
    },
    "stack": [
      "Debian 13",
      "chrony",
      "NTP",
      "systemd"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/07-personnaliser-le-shell-alias-prompt-bashrc-et-profils-par-ut",
    "date": "2026-11-30",
    "level": "beginner",
    "title": {
      "fr": "Personnaliser le shell : alias, prompt, .bashrc et profils",
      "en": "Customise the shell: aliases, prompt, .bashrc and profiles"
    },
    "tagline": {
      "fr": "Un environnement Bash de sysadmin : alias, prompt coloré et fonctions utiles.",
      "en": "A sysadmin Bash environment: aliases, coloured prompt and handy functions."
    },
    "context": {
      "fr": "Personnaliser le shell d'un compte sysadmin pour un travail quotidien plus rapide et lisible.",
      "en": "Customise a sysadmin account's shell for faster, clearer daily work."
    },
    "bullets": {
      "fr": [
        "Alias ls/ll/la colorés, update, reboot et fonctions réseau.",
        "Prompt PS1 coloré : utilisateur@hôte, répertoire courant, séparateur.",
        "Compte sysadmin dédié avec .bash_profile et .bashrc documentés."
      ],
      "en": [
        "Coloured ls/ll/la aliases, update, reboot and network helpers.",
        "Coloured PS1 prompt: user@host, working directory, separator.",
        "Dedicated sysadmin account with documented .bash_profile and .bashrc."
      ]
    },
    "result": {
      "fr": "Profil documenté et réutilisable, appliqué au compte sysadmin.",
      "en": "Documented, reusable profile applied to the sysadmin account."
    },
    "stack": [
      "Bash",
      ".bashrc",
      "PS1",
      "Debian 13"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/38-mettre-en-place-selinux-ou-apparmor-sur-un-service-web-et-co",
    "date": "2026-11-30",
    "level": "advanced",
    "title": {
      "fr": "Mettre en place SELinux ou AppArmor sur un service web et corriger les refus",
      "en": "Set up SELinux or AppArmor on a web service and fix denials"
    },
    "tagline": {
      "fr": "Confinement AppArmor d'un Nginx : profil enforce, refus générés puis corrigés.",
      "en": "AppArmor confinement for Nginx: enforcing profile, denials generated then fixed."
    },
    "context": {
      "fr": "Appliquer un contrôle d'accès obligatoire à un service web et gérer les refus qui en découlent.",
      "en": "Apply mandatory access control to a web service and handle the resulting denials."
    },
    "bullets": {
      "fr": [
        "Installation d'AppArmor, apparmor-utils et auditd.",
        "Profil personnalisé /etc/apparmor.d/usr.sbin.nginx chargé en mode enforce.",
        "Analyse des refus avec aa-logprof, complétion du profil et validation HTTP 200."
      ],
      "en": [
        "Installed AppArmor, apparmor-utils and auditd.",
        "Custom /etc/apparmor.d/usr.sbin.nginx profile loaded in enforce mode.",
        "Denials analysed with aa-logprof, profile completed and HTTP 200 validated."
      ]
    },
    "result": {
      "fr": "Nginx confiné répond en 200 sans nouveau refus ; politique et journal conservés.",
      "en": "Confined Nginx returns 200 with no new denial; policy and audit log kept."
    },
    "stack": [
      "AppArmor",
      "Nginx",
      "auditd",
      "Debian 13"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/48-creer-un-tableau-de-bord-d-etat-systeme-en-temps-reel-avec-u",
    "date": "2026-11-30",
    "level": "advanced",
    "title": {
      "fr": "Tableau de bord d'état système en temps réel avec un script et un serveur web léger",
      "en": "Real-time system status dashboard with a script and a lightweight web server"
    },
    "tagline": {
      "fr": "Une page web locale qui expose CPU, RAM, disques et processus en temps réel.",
      "en": "A local web page exposing CPU, RAM, disks and processes in real time."
    },
    "context": {
      "fr": "Disposer d'une vue de supervision légère, sans base de données ni agent, avant de déployer un vrai outil.",
      "en": "Get a lightweight monitoring view with no database or agent before deploying a real tool."
    },
    "bullets": {
      "fr": [
        "Script Bash lisant les compteurs du noyau (/proc) et générant le statut.",
        "Serveur web Python léger sur le port 8090.",
        "Service systemd tableau-bord.service pour lancer l'ensemble."
      ],
      "en": [
        "Bash script reading kernel counters (/proc) and generating the status.",
        "Lightweight Python web server on port 8090.",
        "systemd tableau-bord.service to run the whole thing."
      ]
    },
    "result": {
      "fr": "Page de statut rafraîchie automatiquement et service supervisé par systemd.",
      "en": "Self-refreshing status page with the service managed by systemd."
    },
    "stack": [
      "Bash",
      "Python",
      "/proc",
      "systemd"
    ]
  },
  {
    "cat": "linux",
    "slug": "01-linux/50-configurer-rsyslog-pour-centraliser-les-logs-de-plusieurs-serveurs-linux",
    "date": "2026-12-12",
    "level": "intermediate",
    "title": {
      "fr": "Configurer rsyslog pour centraliser les logs de plusieurs serveurs Linux",
      "en": "Configure rsyslog to centralise logs from several Linux servers"
    },
    "tagline": {
      "fr": "Collecte centralisée des logs de trois serveurs, chiffrée en TLS 1.3 et authentifiée.",
      "en": "Centralised log collection from three servers, TLS 1.3 encrypted and mutually authenticated."
    },
    "context": {
      "fr": "Centraliser les journaux de lab-linux-01 et lab-linux-03 vers un collecteur, sans lecture manuelle sur chaque machine.",
      "en": "Centralise logs from lab-linux-01 and lab-linux-03 to a collector, with no manual reading on each host."
    },
    "bullets": {
      "fr": [
        "PKI interne (CA, certificats serveur et clients) pour un TLS mutuel.",
        "rsyslog-gnutls sur le collecteur et les clients, fichiers séparés par hôte.",
        "Contrôle TLS, test de panne et vérification des permissions et de la volumétrie."
      ],
      "en": [
        "Internal PKI (CA, server and client certificates) for mutual TLS.",
        "rsyslog-gnutls on collector and clients, with per-host files.",
        "TLS checks, failure test and verification of permissions and volume."
      ]
    },
    "result": {
      "fr": "Logs des deux clients reçus et isolés par hôte, transport chiffré testé.",
      "en": "Logs from both clients received and isolated per host, encrypted transport tested."
    },
    "stack": [
      "rsyslog",
      "TLS",
      "OpenSSL",
      "AppArmor"
    ]
  },
  {
    "cat": "windows",
    "slug": "02-windows/51-installer-windows-server-2022-et-configurer-les-roles-de-base",
    "date": "2026-12-02",
    "level": "beginner",
    "title": {
      "fr": "Installer Windows Server 2022 et configurer les rôles de base",
      "en": "Install Windows Server 2022 and configure core roles"
    },
    "tagline": {
      "fr": "Windows Server 2022 Standard avec les rôles DHCP, DNS et AD DS.",
      "en": "Windows Server 2022 Standard with the DHCP, DNS and AD DS roles."
    },
    "context": {
      "fr": "Installer et préparer deux VM Windows Server pour le lab d'identité.",
      "en": "Install and prepare two Windows Server VMs for the identity lab."
    },
    "bullets": {
      "fr": [
        "Installation de Windows Server 2022 Standard sur lab-win-01 et lab-win-02.",
        "Ajout des rôles DHCP Server, DNS Server et AD DS.",
        "Checklist post-installation : nommage, réseau, mises à jour et vérifications."
      ],
      "en": [
        "Installed Windows Server 2022 Standard on lab-win-01 and lab-win-02.",
        "Added the DHCP Server, DNS Server and AD DS roles.",
        "Post-install checklist: naming, network, updates and verification."
      ]
    },
    "result": {
      "fr": "Fiche d'installation et checklist post-installation complétées avec captures.",
      "en": "Installation sheet and post-install checklist completed with screenshots."
    },
    "stack": [
      "Windows Server 2022",
      "DNS",
      "DHCP",
      "AD DS",
      "VMware"
    ]
  },
  {
    "cat": "windows",
    "slug": "02-windows/60-installer-active-directory-avec-un-controleur-de-domaine-principal",
    "date": "2026-12-20",
    "level": "intermediate",
    "title": {
      "fr": "Installer Active Directory avec un contrôleur de domaine principal",
      "en": "Deploy Active Directory with a primary domain controller"
    },
    "tagline": {
      "fr": "Une forêt entreprise.lab opérationnelle : DC principal, DNS intégré, PKI et GPO.",
      "en": "A working entreprise.lab forest: primary DC, integrated DNS, PKI and GPOs."
    },
    "context": {
      "fr": "Installer Active Directory sur lab-win-01 et en faire une plateforme d'identité réellement exploitable.",
      "en": "Install Active Directory on lab-win-01 and turn it into a truly usable identity platform."
    },
    "bullets": {
      "fr": [
        "Promotion en contrôleur de domaine principal de la forêt entreprise.lab.",
        "12 OU, comptes, DNS intégré, corbeille AD et rôles AD CS.",
        "GPO d'audit et de durcissement, jonction de lab-win-02 et des quatre Linux."
      ],
      "en": [
        "Promoted to primary domain controller of the entreprise.lab forest.",
        "12 OUs, accounts, integrated DNS, AD Recycle Bin and AD CS roles.",
        "Audit and hardening GPO, joined lab-win-02 and the four Linux hosts."
      ]
    },
    "result": {
      "fr": "Domaine fonctionnel : ordinateurs et clients joints, inventaire AD vérifié.",
      "en": "Working domain: computers and clients joined, AD inventory verified."
    },
    "stack": [
      "Active Directory",
      "DNS",
      "GPO",
      "AD CS",
      "Windows Server"
    ]
  },
  {
    "cat": "reseaux",
    "slug": "03-reseaux/03-configurer-le-routage-statique-entre-trois-routeurs",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Configurer le routage statique entre trois routeurs",
      "en": "Configure static routing between three routers"
    },
    "tagline": {
      "fr": "Trois routeurs et deux LAN reliés uniquement par des routes statiques.",
      "en": "Three routers and two LANs linked only by static routes."
    },
    "context": {
      "fr": "Prouver le chemin de bout en bout entre deux réseaux séparés par trois routeurs, saut par saut.",
      "en": "Prove the end-to-end path between two networks separated by three routers, hop by hop."
    },
    "bullets": {
      "fr": [
        "Topologie de cinq namespaces et quatre liens veth en /30.",
        "Activation du routage IPv4 et routes statiques/défaut sur R1, R2, R3.",
        "Vérification ip route get, ping, traceroute et test de panne."
      ],
      "en": [
        "Topology of five namespaces and four /30 veth links.",
        "Enabled IPv4 routing and static/default routes on R1, R2, R3.",
        "Verified with ip route get, ping, traceroute and a failure test."
      ]
    },
    "result": {
      "fr": "Connectivité validée dans les deux sens ; la suppression d'une route coupe le trafic comme prévu.",
      "en": "Connectivity validated both ways; removing a route cuts traffic as expected."
    },
    "stack": [
      "Routage IP",
      "Networking Linux",
      "iproute2",
      "veth"
    ]
  },
  {
    "cat": "reseaux",
    "slug": "03-reseaux/101-concevoir-un-plan-dadressage-ipv4-avec-vlsm-pour-une-entrepr",
    "date": "2026-12-20",
    "level": "beginner",
    "title": {
      "fr": "Concevoir un plan d'adressage IPv4 avec VLSM pour une entreprise de 4 sites",
      "en": "Design an IPv4 VLSM addressing plan for a 4-site company"
    },
    "tagline": {
      "fr": "Plan d'adressage VLSM d'une entreprise fictive de 4 sites, calculé et vérifié.",
      "en": "VLSM addressing plan for a fictional 4-site company, computed and verified."
    },
    "context": {
      "fr": "Concevoir dans 10.120.0.0/16 le plan IPv4 du Groupe Meridian : 19 LAN, 4 liens WAN et 4 loopbacks.",
      "en": "Design the Meridian Group IPv4 plan inside 10.120.0.0/16: 19 LANs, 4 WAN links and 4 loopbacks."
    },
    "bullets": {
      "fr": [
        "Moteur VLSM reproductible en Python à partir d'un fichier de besoins.",
        "Déploiement par site dans des namespaces Linux et vérification croisée.",
        "Test de panne, retour arrière et nettoyage scriptés."
      ],
      "en": [
        "Reproducible Python VLSM engine driven by a requirements file.",
        "Per-site deployment in Linux namespaces with cross-checking.",
        "Scripted failure test, rollback and cleanup."
      ]
    },
    "result": {
      "fr": "Tableau d'adressage et schéma produits, plan déployé et contrôlé sans chevauchement.",
      "en": "Addressing table and diagram produced; plan deployed and checked with no overlap."
    },
    "stack": [
      "IPv4",
      "VLSM",
      "Python",
      "Linux namespaces"
    ]
  },
  {
    "cat": "parefeu",
    "slug": "04-pare-feu-vpn/151-installer-pfsense-en-vm-avec-interfaces-wan-lan-et-dmz",
    "date": "2026-12-21",
    "level": "beginner",
    "title": {
      "fr": "Installer pfSense en VM avec interfaces WAN, LAN et DMZ",
      "en": "Install pfSense in a VM with WAN, LAN and DMZ interfaces"
    },
    "tagline": {
      "fr": "pfSense CE 2.7.2 en VM KVM avec trois interfaces : WAN, LAN et DMZ.",
      "en": "pfSense CE 2.7.2 in a KVM VM with three interfaces: WAN, LAN and DMZ."
    },
    "context": {
      "fr": "Construire une maquette de base pfSense opérationnelle pour le lab.",
      "en": "Build a working baseline pfSense setup for the lab."
    },
    "bullets": {
      "fr": [
        "Vérification de l'ISO et création d'une VM QEMU/KVM de 20 Go.",
        "Installation console ZFS et affectation des NIC vtnet0/1/2.",
        "LAN 10.10.0.1/24 et DMZ 10.20.0.1/24, WebGUI et durcissement SSH."
      ],
      "en": [
        "Verified the ISO and created a 20 GB QEMU/KVM VM.",
        "ZFS console installation and assignment of vtnet0/1/2 NICs.",
        "LAN 10.10.0.1/24 and DMZ 10.20.0.1/24, WebGUI and SSH hardening."
      ]
    },
    "result": {
      "fr": "Maquette pfSense à jour, interfaces nommées et accès WebGUI/SSH contrôlés.",
      "en": "Up-to-date pfSense baseline with named interfaces and controlled WebGUI/SSH access."
    },
    "stack": [
      "pfSense",
      "QEMU/KVM",
      "WAN/LAN/DMZ",
      "SSH"
    ]
  },
  {
    "cat": "parefeu",
    "slug": "04-pare-feu-vpn/163-deployer-un-vpn-wireguard-multi-sites-avec-routage",
    "date": "2026-12-01",
    "level": "intermediate",
    "title": {
      "fr": "Déployer un VPN WireGuard multi-sites avec routage",
      "en": "Deploy a multi-site WireGuard VPN with routing"
    },
    "tagline": {
      "fr": "Un maillage WireGuard entre quatre sites, avec routage des LAN simulés.",
      "en": "A WireGuard mesh across four sites, routing simulated LANs."
    },
    "context": {
      "fr": "Relier quatre sites distants par un tunnel WireGuard et faire transiter le trafic d'un LAN à l'autre.",
      "en": "Connect four remote sites with a WireGuard tunnel and route traffic from one LAN to another."
    },
    "bullets": {
      "fr": [
        "Installation de WireGuard et génération des clés par site.",
        "Maillage des pairs et création des LAN de site en PostUp.",
        "Contrôle du forwarding, publication d'un site web et tests inter-sites."
      ],
      "en": [
        "Installed WireGuard and generated keys per site.",
        "Meshed the peers and created site LANs in PostUp.",
        "Checked forwarding, published a web site and ran inter-site tests."
      ]
    },
    "result": {
      "fr": "Ping et accès HTTP validés entre les LAN distants à travers le VPN.",
      "en": "Ping and HTTP access validated between distant LANs across the VPN."
    },
    "stack": [
      "WireGuard",
      "VPN",
      "Routage IP",
      "Docker"
    ]
  },
  {
    "cat": "supervision",
    "slug": "05-supervision/201-installer-zabbix-server-et-superviser-un-premier-hote-linux",
    "date": "2026-12-20",
    "level": "beginner",
    "title": {
      "fr": "Installer Zabbix server et superviser un premier hôte Linux",
      "en": "Install Zabbix server and monitor a first Linux host"
    },
    "tagline": {
      "fr": "Zabbix 7.0 sur Debian 13 supervisant un premier hôte via l'agent.",
      "en": "Zabbix 7.0 on Debian 13 monitoring a first host through the agent."
    },
    "context": {
      "fr": "Installer un serveur Zabbix complet et superviser réellement un premier hôte Linux.",
      "en": "Install a complete Zabbix server and truly monitor a first Linux host."
    },
    "bullets": {
      "fr": [
        "VM Debian 13, MariaDB, serveur Zabbix, frontend PHP et API JSON-RPC.",
        "Création du groupe et de l'hôte via l'API, durcissement du compte API.",
        "Vérification de bout en bout : hôte visible avec cinq métriques et captures réelles."
      ],
      "en": [
        "Debian 13 VM, MariaDB, Zabbix server, PHP frontend and JSON-RPC API.",
        "Created the group and host through the API, hardened the API account.",
        "End-to-end check: host visible with five metrics and real screenshots."
      ]
    },
    "result": {
      "fr": "Supervision active : hôte en ligne, métriques remontées et alertes disponibles.",
      "en": "Monitoring live: host online, metrics collected and alerts available."
    },
    "stack": [
      "Zabbix 7.0",
      "MariaDB",
      "Apache/PHP",
      "API JSON-RPC",
      "Debian 13"
    ]
  },
  {
    "cat": "supervision",
    "slug": "05-supervision/215-mettre-en-place-prometheus-et-node-exporter-sur-plusieurs-serveurs",
    "date": "2026-12-12",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place Prometheus et node_exporter sur plusieurs serveurs",
      "en": "Set up Prometheus and node_exporter across several servers"
    },
    "tagline": {
      "fr": "Prometheus, node_exporter et Alertmanager sur trois serveurs Linux.",
      "en": "Prometheus, node_exporter and Alertmanager across three Linux servers."
    },
    "context": {
      "fr": "Remplacer une supervision manuelle par un collecteur de métriques unique et des alertes.",
      "en": "Replace manual monitoring with a single metrics collector and alerts."
    },
    "bullets": {
      "fr": [
        "node_exporter installé et activé sur les trois VM.",
        "Prometheus et Alertmanager sur lab-linux-02 avec cibles et règles.",
        "Récepteur d'alertes dédié et test réel par arrêt d'un exporter."
      ],
      "en": [
        "node_exporter installed and enabled on all three VMs.",
        "Prometheus and Alertmanager on lab-linux-02 with targets and rules.",
        "Dedicated alert receiver and a real test by stopping an exporter."
      ]
    },
    "result": {
      "fr": "Quatre cibles up, règles chargées et alerte déclenchée puis reçue.",
      "en": "Four targets up, rules loaded, alert fired and received."
    },
    "stack": [
      "Prometheus",
      "node_exporter",
      "Alertmanager",
      "systemd"
    ]
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/18-serveur-nas-openmediavault-avec-comptes-et-quotas",
    "date": "2026-11-17",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place un serveur NAS (OpenMediaVault) pour les sauvegardes",
      "en": "Set up a NAS server (OpenMediaVault) for backups"
    },
    "tagline": {
      "fr": "Un NAS OpenMediaVault avec comptes, partage SMB privé et quotas par utilisateur.",
      "en": "An OpenMediaVault NAS with accounts, a private SMB share and per-user quotas."
    },
    "context": {
      "fr": "Empêcher qu'un compte de sauvegarde remplisse seul le NAS en appliquant des quotas.",
      "en": "Prevent one backup account from filling the NAS by itself through per-user quotas."
    },
    "bullets": {
      "fr": [
        "VM Debian 13 + OpenMediaVault 8 et disque de données dédié.",
        "Comptes sauvegarde (512 Mio) et archive (256 Mio), partage SMB privé.",
        "Quotas appliqués par l'API/Salt, tests d'écriture depuis le client et persistance."
      ],
      "en": [
        "Debian 13 VM + OpenMediaVault 8 and a dedicated data disk.",
        "sauvegarde (512 MiB) and archive (256 MiB) accounts, private SMB share.",
        "Quotas applied through the API/Salt, client write tests and persistence."
      ]
    },
    "result": {
      "fr": "NAS avec quotas effectifs, partage privé accessible et vérifié après redémarrage.",
      "en": "NAS with enforced quotas, private share reachable and verified after reboot."
    },
    "stack": [
      "OpenMediaVault",
      "SMB",
      "Quotas",
      "Debian 13",
      "API OMV"
    ]
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/314-mettre-en-place-restic-ou-borgbackup-avec-deduplication",
    "date": "2026-12-01",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place Restic ou BorgBackup avec déduplication et chiffrement",
      "en": "Set up Restic or BorgBackup with deduplication and encryption"
    },
    "tagline": {
      "fr": "Sauvegardes BorgBackup chiffrées et dédupliquées, avec restauration vérifiée.",
      "en": "Encrypted, deduplicated BorgBackup backups with a verified restore."
    },
    "context": {
      "fr": "Centraliser les sauvegardes de deux serveurs vers un dépôt distant et mesurer le gain de déduplication.",
      "en": "Centralise backups from two servers to a remote repository and measure deduplication savings."
    },
    "bullets": {
      "fr": [
        "Dépôt Borg sur lab-linux-01 et clients configurés par clé SSH restreinte.",
        "Initialisation, premier envoi et mesure du gain d'espace.",
        "Timer quotidien avec rétention et restauration testée par diff."
      ],
      "en": [
        "Borg repository on lab-linux-01 and clients set up with a restricted SSH key.",
        "Initialisation, first push and space savings measured.",
        "Daily timer with retention and a restore verified by diff."
      ]
    },
    "result": {
      "fr": "Déduplication mesurée, sauvegarde automatisée et restauration conforme.",
      "en": "Deduplication measured, backup automated and restore matching the source."
    },
    "stack": [
      "BorgBackup",
      "SSH",
      "Déduplication",
      "systemd timer"
    ]
  },
  {
    "cat": "sauvegarde",
    "slug": "07-sauvegarde/338-cluster-web-haute-disponibilite-keepalived-haproxy",
    "date": "2026-12-01",
    "level": "advanced",
    "title": {
      "fr": "Construire un cluster web haute disponibilité avec Keepalived et HAProxy",
      "en": "Build a high-availability web cluster with Keepalived and HAProxy"
    },
    "tagline": {
      "fr": "Deux HAProxy derrière Keepalived pour un service web qui survit aux pannes.",
      "en": "Two HAProxy nodes behind Keepalived for a web service that survives failures."
    },
    "context": {
      "fr": "Garantir la continuité d'un service web malgré la panne d'un répartiteur ou d'un serveur applicatif.",
      "en": "Keep a web service available when a load balancer or an application server fails."
    },
    "bullets": {
      "fr": [
        "Deux répartiteurs HAProxy et deux serveurs Nginx déployés.",
        "Adresse virtuelle VRRP Keepalived et répartition de charge.",
        "Mesure de continuité : 150 requêtes pendant une bascule réelle."
      ],
      "en": [
        "Deployed two HAProxy load balancers and two Nginx servers.",
        "Keepalived VRRP virtual address and load distribution.",
        "Continuity measurement: 150 requests during a real failover."
      ]
    },
    "result": {
      "fr": "Service continu pendant la panne, bascule VRRP et répartition vérifiées.",
      "en": "Service stayed up during the failure; VRRP failover and load balancing verified."
    },
    "stack": [
      "Keepalived",
      "HAProxy",
      "Nginx",
      "VRRP"
    ]
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/01-serveur-dns-local-avec-bind9-zones-directe-et-inverse",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Serveur DNS local avec Bind9 : zones directe et inverse",
      "en": "Local DNS server with Bind9: forward and reverse zones"
    },
    "tagline": {
      "fr": "Un serveur DNS autoritaire pour lab.local, zones directe et inverse testées avec dig.",
      "en": "An authoritative DNS server for lab.local, forward and reverse zones tested with dig."
    },
    "context": {
      "fr": "Résoudre les noms du lab et les adresses inverses pour des journaux lisibles, sans servir le reste d'Internet.",
      "en": "Resolve lab names and reverse addresses for readable logs, without serving the rest of the Internet."
    },
    "bullets": {
      "fr": [
        "Configuration nommée limitée au réseau du lab, sans transfert de zone.",
        "Zones db.lab.local (A, MX, SPF) et db.10.0.3 (PTR).",
        "Validation named-checkconf/zone puis tests dig côté client."
      ],
      "en": [
        "named configuration restricted to the lab network, no zone transfers.",
        "db.lab.local (A, MX, SPF) and db.10.0.3 (PTR) zones.",
        "Validated with named-checkconf/zone then dig tests from the client."
      ]
    },
    "result": {
      "fr": "Zones directe et inverse résolues correctement, récursion refusée.",
      "en": "Forward and reverse zones resolved correctly, recursion refused."
    },
    "stack": [
      "Bind9",
      "DNS",
      "dig",
      "Debian 13"
    ]
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/08-mettre-en-place-un-serveur-ntp-pour-tout-le-reseau",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Mettre en place un serveur NTP pour tout le réseau",
      "en": "Set up an NTP server for the whole network"
    },
    "tagline": {
      "fr": "srv-debian13 sert l'heure au réseau autorisé et refuse le reste.",
      "en": "srv-debian13 serves time to the authorised network and refuses everyone else."
    },
    "context": {
      "fr": "Faire du serveur le référentiel de temps du lab, synchronisé sur Internet et filtré par réseau.",
      "en": "Make the server the lab time reference, synced to the Internet and filtered per network."
    },
    "bullets": {
      "fr": [
        "chrony installé, systemd-timesyncd désactivé, pool Internet configuré.",
        "Restriction allow/deny par sous-réseau et vérification chronyc.",
        "Requêtes NTP réelles depuis un client autorisé puis un client refusé."
      ],
      "en": [
        "Installed chrony, disabled systemd-timesyncd, configured Internet pool.",
        "allow/deny restriction per subnet and chronyc verification.",
        "Real NTP requests from an allowed client then a refused one."
      ]
    },
    "result": {
      "fr": "Client autorisé synchronisé, client hors réseau ignoré ; persistance vérifiée.",
      "en": "Allowed client synced, out-of-network client ignored; persistence verified."
    },
    "stack": [
      "chrony",
      "NTP",
      "Debian 13"
    ]
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/354-installer-nginx-et-configurer-un-site-statique-avec-https",
    "date": "2026-11-18",
    "level": "beginner",
    "title": {
      "fr": "Installer Nginx et configurer un site statique avec HTTPS",
      "en": "Install Nginx and configure a static site with HTTPS"
    },
    "tagline": {
      "fr": "Un site statique servi uniquement en HTTPS avec redirection 301 et TLS maîtrisé.",
      "en": "A static site served over HTTPS only, with 301 redirect and controlled TLS."
    },
    "context": {
      "fr": "Servir un site depuis srv-web en n'acceptant que TLS 1.2/1.3, avec un certificat auto-signé.",
      "en": "Serve a site from srv-web accepting only TLS 1.2/1.3, with a self-signed certificate."
    },
    "bullets": {
      "fr": [
        "Clé RSA 3072 et certificat auto-signé multi-noms de 825 jours.",
        "Hôte virtuel Nginx : redirection 80→443, HTTP/2 et refus des protocoles obsolètes.",
        "Batterie de tests locale, redémarrage et accès depuis un autre poste."
      ],
      "en": [
        "RSA 3072 key and multi-name self-signed certificate valid 825 days.",
        "Nginx virtual host: 80→443 redirect, HTTP/2 and legacy protocols refused.",
        "Local test suite, reboot and access from another host."
      ]
    },
    "result": {
      "fr": "Site accessible en HTTP/2 sur 443, redirection et refus TLS conformes.",
      "en": "Site reachable over HTTP/2 on 443; redirect and TLS refusals as expected."
    },
    "stack": [
      "Nginx",
      "TLS",
      "OpenSSL",
      "Debian 13"
    ]
  },
  {
    "cat": "services",
    "slug": "08-services-reseau/75-serveur-de-base-de-donnees-mariadb-avec-replication",
    "date": "2026-11-15",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place un serveur MariaDB avec réplication",
      "en": "Set up a MariaDB server with replication"
    },
    "tagline": {
      "fr": "MariaDB en primaire/réplica : écriture sur l'un, lecture immédiate sur l'autre.",
      "en": "MariaDB primary/replica: write to one, read immediately from the other."
    },
    "context": {
      "fr": "Répliquer une base MariaDB entre deux machines et vérifier le mécanisme de bout en bout.",
      "en": "Replicate a MariaDB database across two machines and verify it end to end."
    },
    "bullets": {
      "fr": [
        "Configuration primaire/réplica et instantané initial.",
        "Comptes applicatifs, branchement du réplica et suivi du retard.",
        "Preuve applicative : écriture sur 192.168.99.11 lue sur le réplica."
      ],
      "en": [
        "Primary/replica configuration and initial snapshot.",
        "Application accounts, replica hook-up and lag monitoring.",
        "Application proof: write on 192.168.99.11 read on the replica."
      ]
    },
    "result": {
      "fr": "Réplique synchronisée en quelques centièmes de seconde, retard mesuré.",
      "en": "Replica synced within hundredths of a second, lag measured."
    },
    "stack": [
      "MariaDB",
      "Réplication",
      "SQL",
      "Debian 13"
    ]
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/04-creer-sa-propre-autorite-de-certification-avec-openssl",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "Créer sa propre autorité de certification avec OpenSSL",
      "en": "Create your own certificate authority with OpenSSL"
    },
    "tagline": {
      "fr": "Une PKI interne complète : CA racine, certificat serveur et révocation.",
      "en": "A complete internal PKI: root CA, server certificate and revocation."
    },
    "context": {
      "fr": "Prouver la chaîne de confiance complète, de la racine auto-signée au certificat utilisé par Nginx.",
      "en": "Prove the full trust chain, from the self-signed root to the certificate used by Nginx."
    },
    "bullets": {
      "fr": [
        "Arborescence de CA, clé racine RSA 4096 protégée par phrase de passe.",
        "Émission d'un certificat serveur avec SAN et usages adaptés.",
        "Vérification openssl verify, tests curl --cacert et révocation avec CRL."
      ],
      "en": [
        "CA tree, RSA 4096 root key protected by a passphrase.",
        "Issued a server certificate with SAN and proper key usages.",
        "openssl verify checks, curl --cacert tests and CRL revocation."
      ]
    },
    "result": {
      "fr": "Chaîne valide, Nginx servi en HTTPS reconnu par le client, révocation fonctionnelle.",
      "en": "Valid chain, HTTPS served by Nginx and trusted by the client, working revocation."
    },
    "stack": [
      "OpenSSL",
      "PKI",
      "Nginx",
      "TLS"
    ]
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/465-802-1x-filaire-avec-freeradius-et-ldap",
    "date": "2026-11-27",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place du 802.1X filaire avec FreeRADIUS et LDAP",
      "en": "Deploy wired 802.1X with FreeRADIUS and LDAP"
    },
    "tagline": {
      "fr": "Un port 802.1X qui n'ouvre l'accès qu'après authentification FreeRADIUS + LDAP.",
      "en": "An 802.1X port that only opens after FreeRADIUS + LDAP authentication."
    },
    "context": {
      "fr": "Reproduire la chaîne d'authentification filaire : commutateur, RADIUS, annuaire LDAP.",
      "en": "Reproduce the wired authentication chain: switch, RADIUS, LDAP directory."
    },
    "bullets": {
      "fr": [
        "Annuaire OpenLDAP, FreeRADIUS et configuration EAPOL.",
        "Topologie de test avec hostapd et scripts port fermé / authentification / refus.",
        "Tests de mauvais mot de passe et persistance après redémarrage."
      ],
      "en": [
        "OpenLDAP directory, FreeRADIUS and EAPOL configuration.",
        "Test topology with hostapd and scripts for closed port / auth / refusal.",
        "Wrong-password tests and persistence after reboot."
      ]
    },
    "result": {
      "fr": "Port ouvert seulement après authentification valide, refus et persistance prouvés.",
      "en": "Port only opened after valid authentication; refusal and persistence proven."
    },
    "stack": [
      "FreeRADIUS",
      "OpenLDAP",
      "802.1X",
      "hostapd"
    ]
  },
  {
    "cat": "identite",
    "slug": "10-identite-pki/471-mettre-en-place-un-pki-a-deux-niveaux-racine-hors-ligne-intermediaire-en-ligne",
    "date": "2026-12-01",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place un PKI à deux niveaux (racine hors ligne, intermédiaire en ligne)",
      "en": "Build a two-tier PKI (offline root, online intermediate)"
    },
    "tagline": {
      "fr": "Une PKI hiérarchisée : racine hors ligne, intermédiaire en ligne et mTLS.",
      "en": "A tiered PKI: offline root, online intermediate and mTLS."
    },
    "context": {
      "fr": "Construire une chaîne de certification réaliste avec publication HTTPS et liste de révocation.",
      "en": "Build a realistic certification chain with HTTPS publishing and a revocation list."
    },
    "bullets": {
      "fr": [
        "Racine hors ligne et autorité intermédiaire en service.",
        "Émission de certificats serveur et client, déploiement Nginx mTLS.",
        "Tests de chaîne, révocation et accès à la CRL."
      ],
      "en": [
        "Offline root and online intermediate authority.",
        "Issued server and client certificates, deployed Nginx mTLS.",
        "Chain tests, revocation and CRL access."
      ]
    },
    "result": {
      "fr": "Chaîne complète validée, mTLS opérationnel et révocation testée.",
      "en": "Full chain validated, mTLS working and revocation tested."
    },
    "stack": [
      "PKI",
      "OpenSSL",
      "mTLS",
      "Nginx",
      "CRL"
    ]
  },
  {
    "cat": "defensive",
    "slug": "11-cybersecurite-defensive/514-mettre-en-place-suricata-avec-regles-personnalisees",
    "date": "2026-12-17",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place Suricata avec règles personnalisées",
      "en": "Deploy Suricata with custom rules"
    },
    "tagline": {
      "fr": "Suricata avec cinq règles maison, testées sur trafic légitime puis attaquant.",
      "en": "Suricata with five custom rules, tested on legitimate then attack traffic."
    },
    "context": {
      "fr": "Détecter le trafic suspect vers le serveur web et SSH sans faux positifs sur le trafic normal.",
      "en": "Detect suspicious traffic to the web and SSH server without false positives on normal traffic."
    },
    "bullets": {
      "fr": [
        "Installation de Suricata et jq, configuration sur l'interface du lab.",
        "Cinq règles locales ciblant le web et SSH.",
        "Trafic légitime sans alerte, puis déclenchement contrôlé de chaque règle."
      ],
      "en": [
        "Installed Suricata and jq, configured on the lab interface.",
        "Five local rules targeting web and SSH.",
        "Legitimate traffic raised no alert, then each rule was triggered on purpose."
      ]
    },
    "result": {
      "fr": "Chaque règle déclenchée et visible dans les journaux, synthèse par règle.",
      "en": "Every rule fired and shows in the logs, with a per-rule summary."
    },
    "stack": [
      "Suricata",
      "IDS",
      "Règles",
      "Debian 13"
    ]
  },
  {
    "cat": "defensive",
    "slug": "11-cybersecurite-defensive/515-mettre-en-place-zeek-pour-analyser-le-trafic-reseau",
    "date": "2026-12-18",
    "level": "intermediate",
    "title": {
      "fr": "Mettre en place Zeek pour analyser le trafic réseau",
      "en": "Deploy Zeek to analyse network traffic"
    },
    "tagline": {
      "fr": "Zeek 9.0.2 sur le trafic du lab, avec quatre détections maison.",
      "en": "Zeek 9.0.2 on lab traffic, with four custom detections."
    },
    "context": {
      "fr": "Transformer les journaux conn, dns et http de Zeek en notices exploitables.",
      "en": "Turn Zeek conn, dns and http logs into actionable notices."
    },
    "bullets": {
      "fr": [
        "Installation depuis le dépôt officiel OBS et configuration sur ens33.",
        "Cible dnsmasq et campagne de trafic légitime + scan Nikto.",
        "Quatre détections : scan, fichier sensible, exfiltration DNS et reconnaissance."
      ],
      "en": [
        "Installed from the official OBS repository and configured on ens33.",
        "dnsmasq target and a campaign of legitimate traffic + Nikto scan.",
        "Four detections: scan, sensitive file, DNS exfiltration and reconnaissance."
      ]
    },
    "result": {
      "fr": "Journaux Zeek exploités et notices horodatées pour chaque scénario.",
      "en": "Zeek logs used and timestamped notices raised for each scenario."
    },
    "stack": [
      "Zeek",
      "Détection réseau",
      "dnsmasq",
      "Debian 13"
    ]
  },
  {
    "cat": "intrusion",
    "slug": "12-tests-intrusion/554-attaque-csrf-sur-application-de-test-et-correction",
    "date": "2026-11-22",
    "level": "beginner",
    "title": {
      "fr": "Réaliser une attaque CSRF sur une application de test et la corriger",
      "en": "Run a CSRF attack on a test app and fix it"
    },
    "tagline": {
      "fr": "Exploiter une faille CSRF sur une banque de test, puis la corriger.",
      "en": "Exploit a CSRF flaw on a test bank app, then fix it."
    },
    "context": {
      "fr": "Montrer comment une requête forgée par un autre site déclenche un virement à l'insu de l'utilisateur.",
      "en": "Show how a request forged by another site triggers a transfer without the user's knowledge."
    },
    "bullets": {
      "fr": [
        "Application bancaire naïve en Python et scénario d'attaque reproductible.",
        "Correction par jeton anti-CSRF et vérification SameSite.",
        "Nouvelle tentative bloquée et persistance après redémarrage."
      ],
      "en": [
        "Naive Python banking app and a reproducible attack scenario.",
        "Fixed with an anti-CSRF token and SameSite checks.",
        "New attempt blocked and fix verified after reboot."
      ]
    },
    "result": {
      "fr": "Attaque réussie avant correction, rejetée après ; jeton anti-CSRF validé.",
      "en": "Attack succeeded before the fix and was rejected after; anti-CSRF token validated."
    },
    "stack": [
      "CSRF",
      "Python",
      "Sécurité web",
      "HTTP"
    ]
  },
  {
    "cat": "intrusion",
    "slug": "12-tests-intrusion/561-test-dintrusion-sur-juice-shop",
    "date": "2026-11-30",
    "level": "intermediate",
    "title": {
      "fr": "Test d'intrusion complet sur Juice Shop",
      "en": "Full penetration test on Juice Shop"
    },
    "tagline": {
      "fr": "Audit HTTP complet de Juice Shop : 10 vulnérabilités prouvées.",
      "en": "Full HTTP audit of Juice Shop: 10 proven vulnerabilities."
    },
    "context": {
      "fr": "Mener un test d'intrusion reproductible sur une cible volontairement vulnérable.",
      "en": "Run a reproducible penetration test against an intentionally vulnerable target."
    },
    "bullets": {
      "fr": [
        "Reconnaissance de la surface, outils et navigateur d'audit.",
        "Injection SQL, contrôle d'accès, fichiers exposés, XSS et logique métier.",
        "Rapport structuré avec 10 constats, preuves et remédiations."
      ],
      "en": [
        "Surface reconnaissance, tooling and audit browser.",
        "SQL injection, access control, exposed files, XSS and business logic.",
        "Structured report with 10 findings, evidence and remediations."
      ]
    },
    "result": {
      "fr": "Rapport de 10 vulnérabilités documentées et reproductibles.",
      "en": "Report of 10 documented, reproducible vulnerabilities."
    },
    "stack": [
      "OWASP Juice Shop",
      "Docker",
      "Sécurité web",
      "Pentest"
    ]
  },
  {
    "cat": "conteneurs",
    "slug": "14-conteneurs-kubernetes/01-installer-docker-et-executer-ses-premiers-conteneurs",
    "date": "2026-12-21",
    "level": "beginner",
    "title": {
      "fr": "Installer Docker et exécuter ses premiers conteneurs",
      "en": "Install Docker and run your first containers"
    },
    "tagline": {
      "fr": "Docker CE installé depuis le dépôt officiel, trois conteneurs lancés et inspectés.",
      "en": "Docker CE from the official repo, three containers run and inspected."
    },
    "context": {
      "fr": "Découvrir Docker sur Debian 13 avec nginx, redis et un conteneur d'outillage.",
      "en": "Get started with Docker on Debian 13 using nginx, redis and a tooling container."
    },
    "bullets": {
      "fr": [
        "Installation de Docker CE et téléchargement de nginx:alpine, redis:7-alpine et alpine:3.20.",
        "Lancement, inspection des conteneurs et persistance après redémarrage de la VM.",
        "Scripts d'inspection et captures console."
      ],
      "en": [
        "Installed Docker CE and pulled nginx:alpine, redis:7-alpine and alpine:3.20.",
        "Ran and inspected the containers, checked persistence after VM reboot.",
        "Inspection scripts and console screenshots."
      ]
    },
    "result": {
      "fr": "Trois conteneurs opérationnels et redémarrés automatiquement, preuves conservées.",
      "en": "Three containers working and restarted automatically, evidence kept."
    },
    "stack": [
      "Docker",
      "Nginx",
      "Redis",
      "Alpine",
      "Debian 13"
    ]
  },
  {
    "cat": "bdd",
    "slug": "16-bases-de-donnees/01-postgresql-premiere-base-avec-des-tables-liees",
    "date": "2026-11-15",
    "level": "beginner",
    "title": {
      "fr": "PostgreSQL : première base avec des tables liées",
      "en": "PostgreSQL: first database with related tables"
    },
    "tagline": {
      "fr": "Une base PostgreSQL lab_stock avec tables liées, vue et rôle applicatif.",
      "en": "A PostgreSQL lab_stock database with linked tables, a view and an application role."
    },
    "context": {
      "fr": "Construire une vraie base relationnelle (fournisseurs, articles, mouvements) accessible par TCP.",
      "en": "Build a real relational database (suppliers, items, movements) reachable over TCP."
    },
    "bullets": {
      "fr": [
        "Schéma avec clés étrangères et vue de calcul du stock restant.",
        "Rôle lab_admin, données de test et accès distant contrôlé.",
        "Redémarrage de la VM pour vérifier la persistance de la base et de l'écoute."
      ],
      "en": [
        "Schema with foreign keys and a view computing remaining stock.",
        "lab_admin role, test data and controlled remote access.",
        "VM reboot to verify database and listener persistence."
      ]
    },
    "result": {
      "fr": "Base opérationnelle, accessible en TCP et conservée après redémarrage.",
      "en": "Database working, reachable over TCP and kept across reboot."
    },
    "stack": [
      "PostgreSQL 17",
      "SQL",
      "psql",
      "Debian 13"
    ]
  },
  {
    "cat": "bdd",
    "slug": "16-bases-de-donnees/74-mettre-en-place-une-procedure-de-migration-de-schema-de-base",
    "date": "2026-11-15",
    "level": "intermediate",
    "title": {
      "fr": "Migration de schéma de base de données sans interruption",
      "en": "Zero-downtime database schema migration"
    },
    "tagline": {
      "fr": "Migrer 3,2 millions de lignes sans bloquer les écritures.",
      "en": "Migrate 3.2 million rows without blocking writes."
    },
    "context": {
      "fr": "Comparer une migration bloquante et une migration en ligne sous charge réelle.",
      "en": "Compare a blocking migration with an online migration under real load."
    },
    "bullets": {
      "fr": [
        "Table de 3 000 000 de lignes et charge d'insertion continue.",
        "Phase A : index bloquant ; phase B : colonne, contrainte et index en ligne.",
        "Vérification de l'état final et mesure de l'impact sur les écritures."
      ],
      "en": [
        "3,000,000-row table with continuous insert load.",
        "Phase A: blocking index; phase B: online column, constraint and index.",
        "Final state verification and measured impact on writes."
      ]
    },
    "result": {
      "fr": "Migration en ligne appliquée sans interruption des écritures, mesurée sous charge.",
      "en": "Online migration applied with no write interruption, measured under load."
    },
    "stack": [
      "PostgreSQL",
      "SQL",
      "Migrations",
      "Index"
    ]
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
