export interface InteractiveAction {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
  order?: number; // Order in which correct actions must be clicked
}

export interface Task {
  id: string;
  title: string;
  description: string;
}

export interface GamePhase {
  id: number;
  title: string;
  mission: string;
  tasks: Task[];
  interactiveActions: InteractiveAction[];
  solution: string;
}

export const gameData: GamePhase[] = [
  {
    id: 1,
    title: "Fase 1: El Servidor Central",
    mission: "La infraestructura de Nexus Corp està fragmentada. La teva missió és restablir el servei LDAP. Has d'instal·lar i configurar el domini base correctament.",
    tasks: [
      { id: "1.1", title: "Instal·lació", description: "Preparar el sistema amb slapd." },
      { id: "1.2", title: "Domini", description: "Configurar dc=nexus,dc=com." },
      { id: "1.3", title: "Activació", description: "Posar el servei en marxa." }
    ],
    interactiveActions: [
      { id: "a1", label: "apt install slapd", isCorrect: true, order: 1, feedback: "Paquets base instal·lats." },
      { id: "a2", label: "systemctl stop ldap", isCorrect: false, feedback: "Error: No pots aturar un servei que encara no has configurat." },
      { id: "a3", label: "dpkg-reconfigure slapd", isCorrect: true, order: 2, feedback: "Configurant domini dc=nexus,dc=com." },
      { id: "a4", label: "apt install mysql", isCorrect: false, feedback: "Error: LDAP no requereix MySQL per aquesta missió." },
      { id: "a5", label: "check service status", isCorrect: true, order: 3, feedback: "Servidor detectat i operatiu!" },
      { id: "a6", label: "format /", isCorrect: false, feedback: "CRÍTIC: Has esborrat el sistema!" }
    ],
    solution: "1. Instal·la (apt install slapd) -> 2. Configura (dpkg-reconfigure) -> 3. Verifica estat."
  },
  {
    id: 2,
    title: "Fase 2: El Cens de Nexus",
    mission: "Cal poblar l'arbre LDAP amb les Unitats Organitzatives. Sense el cens, no hi ha usuaris que puguin accedir.",
    tasks: [
      { id: "2.1", title: "Estructura", description: "Crear People i Groups." },
      { id: "2.2", title: "Identitat", description: "Afegir l'usuari operador1." }
    ],
    interactiveActions: [
      { id: "b1", label: "nano base.ldif", isCorrect: true, order: 1, feedback: "Fitxer LDIF definit amb OUs." },
      { id: "b2", label: "ldapadd -f base.ldif", isCorrect: true, order: 2, feedback: "Arbre base injectat directament." },
      { id: "b3", label: "ldapdelete (all)", isCorrect: false, feedback: "Error: Estàs intentant esborrar la base de dades!" },
      { id: "b4", label: "ldapadd -f user.ldif", isCorrect: true, order: 3, feedback: "Operador1 creat amb èxit." },
      { id: "b5", label: "ping google.com", isCorrect: false, feedback: "Error: No busquem sortir a internet ara." },
      { id: "b6", label: "assign UID 5000", isCorrect: false, feedback: "Aquesta acció ha d'estar dins del fitxer LDIF." }
    ],
    solution: "1. Defineix OUs (ldif) -> 2. Puja OUs (ldapadd) -> 3. Puja usuari (user.ldif)."
  },
  {
    id: 3,
    title: "Fase 3: El Pont de Dades",
    mission: "La màquina 'nexus-client' ha de confiar plenament en el servidor per a l'autenticació. Configura el client per tal que els usuaris d'LDAP puguin fer login des de qualsevol terminal de la xarxa.",
    tasks: [
      { id: "3.1", title: "Client LDAP", description: "Instal·lar libnss-ldap." },
      { id: "3.2", title: "NSSwitch", description: "Habilitar la resolució LDAP." }
    ],
    interactiveActions: [
      { id: "c1", label: "apt install libnss-ldap", isCorrect: true, order: 1, feedback: "Llibreries client preparades." },
      { id: "c2", label: "modify /etc/nsswitch.conf", isCorrect: true, order: 2, feedback: "Resolució LDAP afegida a passwd." },
      { id: "c3", label: "reboot server", isCorrect: false, feedback: "Innecessari: Aturaràs el servei per a tothom." },
      { id: "c4", label: "getent passwd operador1", isCorrect: true, order: 3, feedback: "L'usuari ja és visible al client!" },
      { id: "c5", label: "ssh localhost", isCorrect: false, feedback: "Primer has de comprovar si l'usuari existeix." },
      { id: "c6", label: "apt remove slapd", isCorrect: false, feedback: "Error: Estàs desinstal·lant el servidor des del client!" }
    ],
    solution: "1. Instal·la libnss -> 2. Modifica nsswitch -> 3. Verifica amb getent."
  },
  {
    id: 4,
    title: "Fase 4: El Perfil Nòmada",
    mission: "Munta els directoris NFS i activa la creació automàtica de carpetes home.",
    tasks: [
      { id: "4.1", title: "NFS", description: "Exportar i muntar /home/profs." },
      { id: "4.2", title: "PAM", description: "Activar pam_mkhomedir." }
    ],
    interactiveActions: [
      { id: "d1", label: "edit /etc/exports", isCorrect: true, order: 1, feedback: "Recursos NFS compartits al servidor." },
      { id: "d2", label: "mount -a", isCorrect: true, order: 2, feedback: "Unitats muntades al client." },
      { id: "d3", label: "enable pam_mkhomedir", isCorrect: true, order: 3, feedback: "Creació de homes automàtica activa." },
      { id: "d4", label: "chmod 000 /home", isCorrect: false, feedback: "Error: Has bloquejat l'accés a tots els homes!" },
      { id: "d5", label: "apt install games", isCorrect: false, feedback: "Nexus no permet jocs durant la missió." },
      { id: "d6", label: "logout & login", isCorrect: true, order: 4, feedback: "Sincronització total completada. Benvingut de nou, Operador." }
    ],
    solution: "1. Exporta NFS -> 2. Munta NFS -> 3. Activa PAM mkhomedir -> 4. Login."
  }
];
