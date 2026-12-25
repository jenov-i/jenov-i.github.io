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
    "id": "loba",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/01-loba-messagerie-instantanee-auto-hebergee",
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
    "id": "bacula",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/06-sauvegarde-restauration-bacula-nas",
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
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/07-supervision-nagios-core-telegram",
    "year": "2026",
    "cat": "sec",
    "featured": false,
    "title": {
      "fr": "Supervision Nagios Core + notifications Telegram",
      "en": "Nagios Core monitoring + Telegram alerts"
    },
    "tagline": {
      "fr": "Projet de groupe M1 : 12 contrôles actifs, alertes Telegram et preuves par scénarios.",
      "en": "MSc group project: 12 active checks, Telegram alerts and scenario-based proof."
    },
    "context": {
      "fr": "Projet de groupe en Master 1 sur Ubuntu Server 22.04 LTS : trois VM VMware (nagios-srv, srv-linux, pc-w10), supervision sans agent de douze contrôles et notifications Telegram, livré avec un rapport de 37 pages.",
      "en": "MSc group project on Ubuntu Server 22.04 LTS: three VMware VMs (nagios-srv, srv-linux, pc-w10), agentless monitoring of twelve checks and Telegram notifications, delivered with a 37-page report."
    },
    "bullets": {
      "fr": [
        "Nagios Core 4.5.14 et Nagios Plugins 2.5 sur Ubuntu Server 22.04 LTS.",
        "Douze contrôles actifs (ICMP, SSH, HTTP, HTTPS, DNS, RDP/TCP, disque, charge) avec seuils OK / WARNING / CRITICAL.",
        "Confirmation SOFT / HARD après trois essais et alerte Telegram via l’API Bot.",
        "Cinq scénarios de panne : arrêt d’Apache, arrêt de Bind9, latence tc netem, coupure du poste Windows.",
        "Rapport de 37 pages avec captures, scripts et configuration."
      ],
      "en": [
        "Nagios Core 4.5.14 and Nagios Plugins 2.5 on Ubuntu Server 22.04 LTS.",
        "Twelve active checks (ICMP, SSH, HTTP, HTTPS, DNS, RDP/TCP, disk, load) with OK / WARNING / CRITICAL thresholds.",
        "SOFT / HARD confirmation after three attempts and Telegram alerts through the Bot API.",
        "Five failure scenarios: Apache stopped, Bind9 stopped, tc netem latency, Windows PC down.",
        "37-page report with screenshots, scripts and configuration."
      ]
    },
    "result": {
      "fr": "Détection, notification Telegram et rétablissement validés sur les cinq scénarios ; rapport et scripts publiés.",
      "en": "Detection, Telegram notification and recovery validated across all five scenarios; report and scripts published."
    },
    "stack": [
      "Nagios Core",
      "Ubuntu 22.04",
      "Telegram",
      "Bash",
      "VMware"
    ]
  },
  {
    "id": "postfix",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/08-serveur-messagerie-postfix-dovecot",
    "year": "2026",
    "cat": "sys",
    "featured": false,
    "title": {
      "fr": "Serveur de messagerie Postfix / Dovecot",
      "en": "Postfix / Dovecot mail server"
    },
    "tagline": {
      "fr": "SMTP, IMAP, anti-spam, antivirus et TLS — un serveur mail complet.",
      "en": "SMTP, IMAP, anti-spam, antivirus and TLS — a complete mail server."
    },
    "context": {
      "fr": "TP noté de Master 1 sur Ubuntu Server 22.04 LTS : trois VM, un serveur Postfix/Dovecot complet pour lab.local, des clients Thunderbird sous Ubuntu Desktop 22.04 et Windows 10, et un rapport de 30 pages.",
      "en": "MSc graded lab on Ubuntu Server 22.04 LTS: three VMs, a complete Postfix/Dovecot server for lab.local, Thunderbird clients on Ubuntu Desktop 22.04 and Windows 10, and a 30-page report."
    },
    "bullets": {
      "fr": [
        "Postfix MTA (SMTP 25, submission 587) et Dovecot MDA (IMAP/IMAPS, POP3/POP3S, LMTP).",
        "Filtrage SpamAssassin avec spamass-milter et antivirus ClamAV (freshclam).",
        "Chiffrement TLS par certificat auto-signé OpenSSL.",
        "Bind9 pour lab.local : zones directe et inverse, MX, SPF et PTR.",
        "Tests d’envoi et de réception avec Thunderbird sous Ubuntu Desktop 22.04 et Windows 10."
      ],
      "en": [
        "Postfix MTA (SMTP 25, submission 587) and Dovecot MDA (IMAP/IMAPS, POP3/POP3S, LMTP).",
        "SpamAssassin filtering with spamass-milter and ClamAV antivirus (freshclam).",
        "TLS encryption with a self-signed OpenSSL certificate.",
        "Bind9 for lab.local: forward and reverse zones, MX, SPF and PTR.",
        "Send and receive tests with Thunderbird on Ubuntu Desktop 22.04 and Windows 10."
      ]
    },
    "result": {
      "fr": "Envoi, réception, chiffrement et filtrage validés entre les deux postes clients ; rapport de 30 pages publié.",
      "en": "Sending, receiving, encryption and filtering validated between both clients; 30-page report published."
    },
    "stack": [
      "Postfix",
      "Dovecot",
      "SpamAssassin",
      "ClamAV",
      "Bind9",
      "OpenSSL",
      "Ubuntu 22.04"
    ]
  },
  {
    "id": "voip",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/09-telephonie-ip-kamailio-asterisk-linphone",
    "year": "2026",
    "cat": "net",
    "featured": false,
    "title": {
      "fr": "Téléphonie IP — Kamailio, Asterisk & Linphone",
      "en": "IP telephony — Kamailio, Asterisk & Linphone"
    },
    "tagline": {
      "fr": "Neuf TP pour disséquer SIP, enregistrer des clients et bâtir un vrai standard IP.",
      "en": "Nine labs to dissect SIP, register clients and build a real IP PBX."
    },
    "context": {
      "fr": "Guide de laboratoire VoIP/SIP avancé (TP0 à TP8) sur VMware Workstation : Linphone et Wireshark, Kamailio + MariaDB, Bind9 SRV/NAPTR/ENUM, puis Asterisk 20 LTS pour les appels, la messagerie vocale et les conférences.",
      "en": "Advanced VoIP/SIP lab guide (TP0 to TP8) on VMware Workstation: Linphone and Wireshark, Kamailio + MariaDB, Bind9 SRV/NAPTR/ENUM, then Asterisk 20 LTS for calls, voicemail and conferences."
    },
    "bullets": {
      "fr": [
        "Appels SIP directs entre Linphone et dissection SIP/SDP/RTP/RTCP avec Wireshark.",
        "Kamailio avec MariaDB en proxy/registrar SIP à authentification Digest.",
        "Bind9 : zones SRV/NAPTR, ENUM et résolution des domaines SIP.",
        "Asterisk 20 LTS en IP-PBX PJSIP : dialplan, messagerie vocale et conférences ConfBridge.",
        "Calcul de bande passante par codec, seuils de qualité et guide de dépannage."
      ],
      "en": [
        "Direct SIP calls between Linphone clients and SIP/SDP/RTP/RTCP dissection with Wireshark.",
        "Kamailio with MariaDB as a Digest-authenticated SIP proxy/registrar.",
        "Bind9: SRV/NAPTR zones, ENUM and SIP domain resolution.",
        "Asterisk 20 LTS as a PJSIP IP-PBX: dial plan, voicemail and ConfBridge conferences.",
        "Per-codec bandwidth calculation, quality thresholds and troubleshooting guide."
      ]
    },
    "result": {
      "fr": "Support de TP de 49 pages publié avec ses 49 pages rendues, couvrant toute la chaîne VoIP, du poste Linphone au standard Asterisk.",
      "en": "49-page lab guide published with all 49 page renders, covering the full VoIP chain from Linphone to the Asterisk PBX."
    },
    "stack": [
      "Kamailio",
      "Asterisk",
      "MariaDB",
      "Bind9",
      "Linphone",
      "Wireshark",
      "VMware"
    ]
  },
  {
    "id": "novnc",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/10-libreoffice-streame-dans-le-navigateur-novnc",
    "year": "2026",
    "cat": "sys",
    "featured": false,
    "title": {
      "fr": "LibreOffice streamé dans le navigateur",
      "en": "LibreOffice streamed to the browser"
    },
    "tagline": {
      "fr": "Docker, Xvfb et noVNC — LibreOffice diffusé aux agents depuis un simple navigateur.",
      "en": "Docker, Xvfb and noVNC — LibreOffice delivered to staff from a plain browser."
    },
    "context": {
      "fr": "Projet de Master 1 (CFI-CIRAS) : un ministère à Brazzaville exploite LibreOffice sur des centaines de postes Windows ; la suite est encapsulée dans un conteneur Docker sur un serveur Ubuntu central et diffusée via noVNC.",
      "en": "MSc project (CFI-CIRAS): a ministry in Brazzaville runs LibreOffice on hundreds of Windows PCs; the suite is packaged in a Docker container on a central Ubuntu server and streamed through noVNC."
    },
    "bullets": {
      "fr": [
        "Image Docker avec Xvfb, XFCE4, x11vnc et noVNC pour diffuser LibreOffice (Writer, Calc, Impress, Draw).",
        "Aucune installation côté postes agents : accès par Chrome ou Edge.",
        "Réseau VMware Host-Only 192.168.50.0/24, Ubuntu Server 22.04 et Docker Compose.",
        "Pare-feu UFW, validation, dépannage et variante X11."
      ],
      "en": [
        "Docker image with Xvfb, XFCE4, x11vnc and noVNC to stream LibreOffice (Writer, Calc, Impress, Draw).",
        "Nothing installed on client PCs: access through Chrome or Edge.",
        "VMware Host-Only network 192.168.50.0/24, Ubuntu Server 22.04 and Docker Compose.",
        "UFW firewall, validation, troubleshooting and X11 variant."
      ]
    },
    "result": {
      "fr": "Suite bureautique accessible depuis le navigateur des postes clients, sans installation locale ; rapport de 23 pages publié.",
      "en": "Office suite available from client browsers with no local installation; 23-page report published."
    },
    "stack": [
      "Docker",
      "Xvfb",
      "XFCE4",
      "x11vnc",
      "noVNC",
      "LibreOffice",
      "Ubuntu 22.04"
    ]
  },
  {
    "id": "dvwa",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/11-securite-web-dvwa-attaques-et-remediation",
    "year": "2026",
    "cat": "sec",
    "featured": false,
    "title": {
      "fr": "Sécurité web — attaques et remédiation",
      "en": "Web security — attacks and remediation"
    },
    "tagline": {
      "fr": "DVWA et OWASP ZAP : cinq attaques déroulées, cinq remédiations expliquées.",
      "en": "DVWA and OWASP ZAP: five attacks walked through, five remediations explained."
    },
    "context": {
      "fr": "Atelier de sécurité web sur une VM Ubuntu Server LAMP isolée : DVWA déployée puis cinq scénarios d’attaque (injection SQL, CSRF, contournement de CSP) avec leur cause racine et les correctifs attendus.",
      "en": "Web security workshop on an isolated Ubuntu Server LAMP VM: DVWA deployed, then five attack scenarios (SQL injection, CSRF, CSP bypass) with root cause and expected fixes."
    },
    "bullets": {
      "fr": [
        "SQL Injection niveau Low puis Medium avec interception OWASP ZAP.",
        "CSRF niveau Low puis contournement du jeton en Medium.",
        "CSP Bypass niveau Low puis Medium.",
        "Remédiations : requêtes préparées, jetons CSRF, vérification de l’ancien mot de passe, CSP à nonce, validation serveur."
      ],
      "en": [
        "SQL Injection Low level, then Medium with OWASP ZAP interception.",
        "CSRF Low level, then token bypass at Medium.",
        "CSP Bypass Low level, then Medium.",
        "Remediations: prepared statements, CSRF tokens, old-password check, nonce-based CSP, server-side validation."
      ]
    },
    "result": {
      "fr": "Guide de 5 attaques documenté avec résultats attendus, causes racines et remédiations ; 11 pages rendues publiées.",
      "en": "Guide to 5 attacks documented with expected results, root causes and remediations; 11 page renders published."
    },
    "stack": [
      "DVWA",
      "OWASP ZAP",
      "PHP",
      "MySQL",
      "Apache",
      "CSP"
    ]
  },
  {
    "id": "api-rest",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/12-api-rest-nodejs-mongodb-documentee",
    "year": "2026",
    "cat": "dev",
    "featured": false,
    "title": {
      "fr": "API REST Node.js / MongoDB documentée",
      "en": "Documented Node.js / MongoDB REST API"
    },
    "tagline": {
      "fr": "Une API bancaire REST, documentée avec Swagger et testée pour de vrai.",
      "en": "A REST banking API, documented with Swagger and actually tested."
    },
    "context": {
      "fr": "TP noté de Master 1 sur Ubuntu Server 22.04 : administrer MongoDB 7.0, développer une API bancaire Node.js/Express avec Mongoose et la valider dans Swagger UI et en curl.",
      "en": "MSc graded lab on Ubuntu Server 22.04: administer MongoDB 7.0, build a Node.js/Express banking API with Mongoose and validate it in Swagger UI and curl."
    },
    "bullets": {
      "fr": [
        "MongoDB 7.0 administré avec mongosh sur la base banque.",
        "Projet Node.js/Express avec Mongoose et cinq endpoints CRUD, dont l’opération de versement.",
        "Documentation interactive Swagger UI et tests réels des endpoints.",
        "Rapport détaillé TP3 de 13 pages publié avec ses captures."
      ],
      "en": [
        "MongoDB 7.0 administered with mongosh on the banque database.",
        "Node.js/Express project with Mongoose and five CRUD endpoints, including the deposit operation.",
        "Interactive Swagger UI documentation and real endpoint tests.",
        "13-page detailed TP3 report published with its screenshots."
      ]
    },
    "result": {
      "fr": "API bancaire opérationnelle et documentée : créations, lectures, mises à jour, suppression et versement validés dans Swagger UI.",
      "en": "Working, documented banking API: creates, reads, updates, deletion and deposit validated in Swagger UI."
    },
    "stack": [
      "Node.js",
      "Express",
      "MongoDB 7.0",
      "Mongoose",
      "Swagger UI",
      "Ubuntu 22.04"
    ]
  },
  {
    "id": "graylog",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/15-supervision-logs-centralises-graylog-opensearch-rsyslog",
    "year": "2025",
    "cat": "sys",
    "featured": false,
    "title": {
      "fr": "Supervision centralisée des logs — Graylog, OpenSearch & rsyslog",
      "en": "Centralised log management — Graylog, OpenSearch & rsyslog"
    },
    "tagline": {
      "fr": "Tous les journaux Linux dans une seule interface de recherche.",
      "en": "All Linux logs in one searchable interface."
    },
    "context": {
      "fr": "Mémoire ESGAE (LP-ARS 2024-2025) : collecter, router et rechercher les journaux de serveurs Linux avec Graylog 6.1, OpenSearch 2.x et rsyslog, sur deux VM Ubuntu 22.04 en réseau NAT dédié.",
      "en": "ESGAE thesis (LP-ARS 2024-2025): collect, route and search Linux server logs with Graylog 6.1, OpenSearch 2.x and rsyslog, on two Ubuntu 22.04 VMs in a dedicated NAT network."
    },
    "bullets": {
      "fr": [
        "Deux VM Ubuntu Server 22.04 : graylog-srv (Java 17, MongoDB 6.0, OpenSearch 2.x, Graylog 6.1) et srv-test (rsyslog).",
        "Input Syslog UDP 514, Index Set et Stream dédiés au routage des messages.",
        "Recherches Graylog : source:srv-test, échecs d’authentification SSH et adresse source.",
        "28 captures réelles, 8 configurations, 8 scripts Bash et 3 extraits publiés, secrets remplacés par des placeholders."
      ],
      "en": [
        "Two Ubuntu Server 22.04 VMs: graylog-srv (Java 17, MongoDB 6.0, OpenSearch 2.x, Graylog 6.1) and srv-test (rsyslog).",
        "Syslog UDP 514 input, Index Set and Stream dedicated to message routing.",
        "Graylog searches: source:srv-test, SSH authentication failures and source address.",
        "28 real screenshots, 8 configurations, 8 Bash scripts and 3 excerpts published, secrets replaced by placeholders."
      ]
    },
    "result": {
      "fr": "Collecte et recherche prouvées : journaux reçus en UDP 514, routés dans Linux Stream et retrouvés horodatés dans Graylog.",
      "en": "Collection and search proven: logs received over UDP 514, routed into Linux Stream and retrieved with timestamps in Graylog."
    },
    "stack": [
      "Graylog 6.1",
      "OpenSearch 2.x",
      "MongoDB 6.0",
      "rsyslog",
      "Ubuntu 22.04",
      "VMware"
    ]
  },
  {
    "id": "graylog-multisite",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/16-deploiement-multisites-logs-graylog-beats-wireguard",
    "year": "2026",
    "cat": "net",
    "featured": true,
    "title": {
      "fr": "Déploiement multi-sites de logs — Graylog, Beats & WireGuard",
      "en": "Multi-site log collection — Graylog, Beats & WireGuard"
    },
    "tagline": {
      "fr": "Trois sites, un tunnel WireGuard, des journaux Linux et Windows au même endroit.",
      "en": "Three sites, one WireGuard tunnel, Linux and Windows logs in one place."
    },
    "context": {
      "fr": "Mémoire ESGAE 2025-2026 : trois VM sur trois réseaux Host-Only, reliées par un VPN WireGuard en étoile, avec Filebeat (Linux) et Winlogbeat (Windows Server 2025) qui envoient leurs événements à Graylog.",
      "en": "ESGAE thesis 2025-2026: three VMs on three Host-Only networks, linked by a hub-and-spoke WireGuard VPN, with Filebeat (Linux) and Winlogbeat (Windows Server 2025) shipping events to Graylog."
    },
    "bullets": {
      "fr": [
        "Trois VM : graylog-srv (Ubuntu 22.04), client-srv (Ubuntu 22.04) et winserv25 (Windows Server 2025).",
        "VPN WireGuard en étoile 10.10.10.0/24 et Beats Input Graylog sur le port 5044.",
        "Filebeat 9.3.2 pour les journaux Linux, Winlogbeat 9.3.2 pour les événements Windows.",
        "19 captures, 10 configurations, 12 scripts et 3 extraits publiés ; Streams, dashboards et alertes décrits."
      ],
      "en": [
        "Three VMs: graylog-srv (Ubuntu 22.04), client-srv (Ubuntu 22.04) and winserv25 (Windows Server 2025).",
        "Hub-and-spoke WireGuard VPN 10.10.10.0/24 and Graylog Beats Input on port 5044.",
        "Filebeat 9.3.2 for Linux logs, Winlogbeat 9.3.2 for Windows events.",
        "19 screenshots, 10 configurations, 12 scripts and 3 excerpts published; Streams, dashboards and alerts described."
      ]
    },
    "result": {
      "fr": "Collecte depuis le Site A prouvée à travers WireGuard (Filebeat actif, 9 résultats dans Graylog) et chaîne Winlogbeat testée côté Site B.",
      "en": "Collection from Site A proven across WireGuard (Filebeat active, 9 results in Graylog) and Winlogbeat chain tested on Site B."
    },
    "stack": [
      "Graylog 6.1",
      "OpenSearch 2.x",
      "WireGuard",
      "Filebeat",
      "Winlogbeat",
      "Windows Server 2025",
      "Ubuntu 22.04"
    ]
  },
  {
    "id": "wifi-auth",
    "fiche": "https://github.com/jenov-i/sysadmin-lab/tree/main/21-projets-personnels/17-implmentation-authentification-pfsense-ldap-freeradius",
    "year": "2025",
    "cat": "sec",
    "featured": true,
    "title": {
      "fr": "Authentification Wi-Fi centralisée — pfSense, OpenLDAP & FreeRADIUS",
      "en": "Centralised Wi-Fi authentication — pfSense, OpenLDAP & FreeRADIUS"
    },
    "tagline": {
      "fr": "Un portail captif qui valide les comptes dans l’annuaire avant d’ouvrir Internet.",
      "en": "A captive portal that validates directory accounts before granting Internet access."
    },
    "context": {
      "fr": "Mémoire de licence professionnelle (LP-ASR 2024-2025) : pfSense 2.7.2 en pare-feu, DHCP et portail captif pour les employés, FreeRADIUS 3.0 et OpenLDAP pour valider les comptes, avec deux SSID simulés sur bornes D-Link DWL-2600AP.",
      "en": "Bachelor’s thesis (LP-ASR 2024-2025): pfSense 2.7.2 as firewall, DHCP and captive portal for staff, FreeRADIUS 3.0 and OpenLDAP to validate accounts, with two SSIDs simulated on D-Link DWL-2600AP access points."
    },
    "bullets": {
      "fr": [
        "pfSense 2.7.2 avec trois interfaces : WAN, LAN_EMPLOYES et LAN_INVITES.",
        "OpenLDAP (slapd) : base dc=test,dc=local, groupes admins et employes, comptes de démonstration.",
        "FreeRADIUS 3.0 connecté à l’annuaire par le module LDAP, client pfSense déclaré.",
        "SSID WIFI_EMPLOYES en portail captif et WIFI_INVITES en WPA2-PSK.",
        "21 captures assainies, 12 configurations et 12 scripts publiés, secrets masqués."
      ],
      "en": [
        "pfSense 2.7.2 with three interfaces: WAN, LAN_EMPLOYES and LAN_INVITES.",
        "OpenLDAP (slapd): dc=test,dc=local base, admins and employes groups, demo accounts.",
        "FreeRADIUS 3.0 linked to the directory through the LDAP module, pfSense RADIUS client declared.",
        "WIFI_EMPLOYES SSID on a captive portal, WIFI_INVITES in WPA2-PSK.",
        "21 sanitised screenshots, 12 configurations and 12 scripts published, secrets masked."
      ]
    },
    "result": {
      "fr": "Test RADIUS/LDAP validé (Access-Accept pour employe1) et portail captif configuré ; scénarios finaux documentés comme déclarés.",
      "en": "RADIUS/LDAP test validated (Access-Accept for employe1) and captive portal configured; final scenarios documented as declared."
    },
    "stack": [
      "pfSense 2.7",
      "OpenLDAP",
      "FreeRADIUS",
      "Ubuntu 22.04",
      "WPA2",
      "VMware"
    ]
  }
];
