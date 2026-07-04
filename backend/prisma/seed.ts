import { PrismaClient, StatutEquipement, SeverityIncident, StatutIncident, ActivityType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding NetPark database...');

  await prisma.activity.deleteMany();
  await prisma.incident.deleteMany();
  await prisma.equipement.deleteMany();
  await prisma.personnel.deleteMany();

  const personnelData = [
    { nom: 'Mamadou Diallo', dept: 'Informatique', initials: 'MD' },
    { nom: 'Amara Koné', dept: 'Comptabilité', initials: 'AK' },
    { nom: 'Fatoumata Bah', dept: 'Marketing', initials: 'FB' },
    { nom: 'Ibrahim Traoré', dept: 'Direction Générale', initials: 'IT' },
    { nom: 'Aïssatou Camara', dept: 'Ressources Humaines', initials: 'AC' },
    { nom: 'Boubacar Diarra', dept: 'Logistique', initials: 'BD' },
    { nom: 'Kadiatou Soumah', dept: 'Audit & Contrôle', initials: 'KS' },
  ];

  const personnel = await Promise.all(
    personnelData.map((p) => prisma.personnel.create({ data: p })),
  );

  const equipementsData = [
    { nom: 'Dell XPS 15', type: 'Laptop', icon: 'laptop', statut: StatutEquipement.ok, ip: '192.168.1.12', serie: 'SN-4521-DELL', userLabel: 'Mamadou Diallo', dept: 'Informatique', personnelId: personnel[0].id },
    { nom: 'HP LaserJet Pro', type: 'Imprimante', icon: 'printer', statut: StatutEquipement.ok, ip: '192.168.1.30', serie: 'SN-7823-HP', userLabel: 'Amara Koné', dept: 'Comptabilité', personnelId: personnel[1].id },
    { nom: 'Cisco Switch 24P', type: 'Switch', icon: 'switch', statut: StatutEquipement.ok, ip: '192.168.1.1', serie: 'SN-0012-CSCO', userLabel: 'Salle Réseau', dept: 'Infrastructure', personnelId: null },
    { nom: 'MacBook Air M2', type: 'Laptop', icon: 'laptop', statut: StatutEquipement.warn, ip: '192.168.1.45', serie: 'SN-3301-APPL', userLabel: 'Fatoumata Bah', dept: 'Marketing', personnelId: personnel[2].id },
    { nom: 'Dell OptiPlex 7090', type: 'Desktop', icon: 'desktop', statut: StatutEquipement.down, ip: '192.168.1.22', serie: 'SN-8819-DELL', userLabel: 'Ibrahim Traoré', dept: 'DG', personnelId: personnel[3].id },
    { nom: 'Lenovo ThinkPad', type: 'Laptop', icon: 'laptop', statut: StatutEquipement.ok, ip: '192.168.1.55', serie: 'SN-6634-LNV', userLabel: 'Aïssatou Camara', dept: 'RH', personnelId: personnel[4].id },
    { nom: 'Canon MF445dw', type: 'Imprimante', icon: 'printer', statut: StatutEquipement.ok, ip: '192.168.1.38', serie: 'SN-2290-CAN', userLabel: 'Service courrier', dept: 'Administration', personnelId: null },
    { nom: 'HP ProDesk 400', type: 'Desktop', icon: 'desktop', statut: StatutEquipement.warn, ip: '192.168.1.19', serie: 'SN-5501-HP', userLabel: 'Boubacar Diarra', dept: 'Logistique', personnelId: personnel[5].id },
    { nom: 'iPad Pro 12.9"', type: 'Tablette', icon: 'tablet', statut: StatutEquipement.ok, ip: '192.168.1.72', serie: 'SN-9002-APPL', userLabel: 'Direction Générale', dept: 'DG', personnelId: personnel[3].id },
    { nom: 'Dell PowerEdge R740', type: 'Serveur', icon: 'server', statut: StatutEquipement.ok, ip: '192.168.1.5', serie: 'SN-0003-DELL', userLabel: 'Salle Serveur', dept: 'Infrastructure', personnelId: null },
    { nom: 'TP-Link Archer AX6000', type: 'Routeur', icon: 'router', statut: StatutEquipement.ok, ip: '192.168.1.254', serie: 'SN-1190-TPL', userLabel: 'Infrastructure', dept: 'Infrastructure', personnelId: null },
    { nom: 'HP EliteBook 840', type: 'Laptop', icon: 'laptop', statut: StatutEquipement.down, ip: '192.168.1.61', serie: 'SN-7743-HP', userLabel: 'Kadiatou Soumah', dept: 'Audit', personnelId: personnel[6].id },
  ];

  const equipements = await Promise.all(
    equipementsData.map((e) => prisma.equipement.create({ data: e })),
  );

  const incidentsData = [
    { titre: 'Panne disque dur — Dell OptiPlex 7090', desc: 'Disque dur principal défaillant, perte de données partielle signalée.', equipId: equipements[4].id, date: new Date('2024-06-20'), severity: SeverityIncident.critical, statut: StatutIncident.open, reporter: 'Ibrahim Traoré' },
    { titre: 'Surchauffe — HP EliteBook 840', desc: 'Température processeur critique, redémarrages intempestifs constatés.', equipId: equipements[11].id, date: new Date('2024-06-22'), severity: SeverityIncident.critical, statut: StatutIncident.open, reporter: 'Kadiatou Soumah' },
    { titre: 'Lenteur réseau — MacBook Air M2', desc: 'Perte de paquets de 15% observée sur le Wi-Fi. Driver à mettre à jour.', equipId: equipements[3].id, date: new Date('2024-06-19'), severity: SeverityIncident.warning, statut: StatutIncident.open, reporter: 'Fatoumata Bah' },
    { titre: 'Bourrage papier récurrent — HP LaserJet', desc: 'Bourrage toutes les 200 pages. Rouleau à remplacer selon technicien.', equipId: equipements[1].id, date: new Date('2024-06-15'), severity: SeverityIncident.warning, statut: StatutIncident.resolved, reporter: 'Amara Koné' },
    { titre: 'Mise à jour firmware — Cisco Switch', desc: 'Firmware version 15.2, mise à jour planifiée sans interruption de service.', equipId: equipements[2].id, date: new Date('2024-06-10'), severity: SeverityIncident.warning, statut: StatutIncident.resolved, reporter: 'Système' },
  ];

  await Promise.all(
    incidentsData.map((i) => prisma.incident.create({ data: i })),
  );

  const activityData = [
    { type: ActivityType.down, text: '<strong>Dell OptiPlex 7090</strong> signalé en panne par Ibrahim Traoré', timeLabel: '09:42' },
    { type: ActivityType.ok, text: 'Équipement <strong>TP-Link AX6000</strong> ajouté au parc', timeLabel: '08:15' },
    { type: ActivityType.warn, text: '<strong>MacBook Air M2</strong> : alerte réseau détectée', timeLabel: 'hier 16:30' },
    { type: ActivityType.info, text: 'Rapport mensuel généré et envoyé par <strong>le système</strong>', timeLabel: 'hier 08:00' },
    { type: ActivityType.ok, text: '<strong>HP LaserJet Pro</strong> : incident #4 résolu par le technicien', timeLabel: '15 juin' },
  ];

  await Promise.all(
    activityData.map((a) => prisma.activity.create({ data: a })),
  );

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
