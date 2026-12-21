import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, Mail } from "@/components/LegalPage";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({ meta: [{ title: "Politique de confidentialité — PharmaGarde" }] }),
  component: ConfidentialitePage,
});

function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="21 décembre 2026">
      <p>
        PharmaGarde aide à trouver une pharmacie de garde ou ouverte au Togo. Vous pouvez l'utiliser
        sans créer de compte et sans donner votre nom, votre numéro ou votre adresse e-mail. Cette
        politique explique quelles données passent par l'application (site web et application
        Android), pourquoi, combien de temps elles sont gardées et quels sont vos droits.
      </p>

      <h2>1. Responsable du traitement</h2>
      <p>
        EBENE SERVICES, SARL unipersonnelle (SARLU), RCCM TG-LFW-01-2026-B13-00075, Adawlato, Lomé
        (Togo). Contact pour toute question sur vos données : <Mail />.
      </p>
      <p>
        Cadre légal : loi n° 2019-014 du 29 octobre 2019 relative à la protection des données à
        caractère personnel. La déclaration des traitements auprès de l'Instance de protection des
        données à caractère personnel (IPDCP) est en cours.
      </p>

      <h2>2. Ce qui reste sur votre téléphone</h2>
      <p>Ces informations sont enregistrées sur votre appareil :</p>
      <ul>
        <li>
          la langue et la zone choisies (la zone est aussi transmise pour charger les pharmacies
          correspondantes, voir point 5) ;
        </li>
        <li>
          votre choix concernant la mesure d'audience et, si vous l'acceptez, l'identifiant et
          l'origine de votre première visite décrits au point 3, ainsi qu'un court journal technique
          du dernier envoi ;
        </li>
        <li>
          une copie des listes de pharmacies, de gardes et de médicaments, pour que l'application
          fonctionne hors connexion ;
        </li>
        <li>
          sur le site, si vous avez fermé le bandeau d'installation, la date de ce choix, pour ne
          pas le réafficher pendant 30 jours ;
        </li>
        <li>
          dans les versions Android 1.0.53 et antérieures, la dernière mise à jour que vous avez
          choisi d'ignorer.
        </li>
      </ul>
      <p>
        <strong>Votre position GPS</strong> n'est utilisée que si vous l'autorisez. Elle sert, sur
        votre téléphone, à trier les pharmacies par distance, à choisir votre zone et à centrer la
        carte. Elle n'est pas envoyée à nos serveurs, sauf si vous l'ajoutez vous-même à un
        signalement (point 4). En revanche, la carte centrée sur votre position télécharge les fonds
        de carte de cette zone auprès d'OpenStreetMap, ce qui peut révéler le secteur où vous vous
        trouvez (point 5). Vous pouvez retirer l'autorisation à tout moment dans les réglages de
        votre téléphone ou de votre navigateur.
      </p>
      <p>
        Vous effacez toutes ces données en vidant les données de l'application ou du site, ou en
        désinstallant l'application.
      </p>

      <h2>3. Mesure d'audience (seulement si vous l'acceptez)</h2>
      <p>
        Au premier lancement, PharmaGarde vous demande si vous acceptez la mesure d'audience. Cette
        version de l'application n'envoie aucune mesure tant que vous n'avez pas dit oui. Si vous
        acceptez, l'application crée un identifiant aléatoire propre à votre appareil (un pseudonyme
        : il ne contient ni votre nom, ni votre numéro) et envoie :
      </p>
      <ul>
        <li>
          à l'ouverture puis au plus une fois par heure : cet identifiant, le type d'appareil
          (application Android ou site web), la version de l'application, la date de première et de
          dernière utilisation ;
        </li>
        <li>
          l'origine de votre première visite si vous êtes venu par un lien marqué (par exemple un
          lien partagé dans un groupe WhatsApp) ;
        </li>
        <li>
          certains gestes, avec leur date : appel d'une pharmacie, appel d'un numéro d'urgence,
          demande d'itinéraire, recherche de médicament (avec seulement « trouvé » ou « non trouvé
          »).
        </li>
      </ul>
      <p>
        Nous n'envoyons jamais le numéro appelé, votre position, ni le texte de vos recherches dans
        cette mesure. Elle sert uniquement à savoir combien de personnes utilisent PharmaGarde, ce
        qui leur est utile et comment elles l'ont connue, pour améliorer le service.
      </p>
      <p>
        Vous pouvez retirer votre accord à tout moment dans{" "}
        <Link to="/about" className="font-semibold text-primary underline">
          À propos
        </Link>
        . L'application cesse alors tout envoi (une mesure déjà en cours d'envoi peut encore
        parvenir au serveur). Les données déjà envoyées restent jusqu'à la fin de leur durée de
        conservation (point 7), sauf si vous demandez leur effacement (point 9).
      </p>
      <p>
        Les versions de l'application publiées avant le 28 novembre 2026 envoyaient cette mesure
        sans demander votre accord. Installez la dernière version pour bénéficier de ce choix.
      </p>

      <h2>4. Signalements</h2>
      <p>
        Si vous signalez une erreur sur une pharmacie, nous recevons : la pharmacie concernée, le
        type de problème, votre message s'il y en a un (500 caractères au plus) et, seulement si
        vous appuyez sur « utiliser ma position », votre position GPS précise à ce moment. Si vous
        avez accepté la mesure d'audience, l'identifiant aléatoire de votre appareil est joint, s'il
        existe, pour relier vos signalements à vos éventuelles demandes sur vos données.
      </p>
      <p>
        Chaque signalement est vérifié par notre équipe avant toute modification. Si les coordonnées
        proposées sont validées comme celles de la pharmacie, elles sont affichées publiquement sur
        sa fiche : n'utilisez votre position que si vous êtes devant la pharmacie. Si une position a
        été publiée par erreur, écrivez-nous pour la retirer. N'écrivez dans le message ni votre
        nom, ni votre numéro, ni aucune information sur votre santé.
      </p>

      <h2>5. Recherches, carte et services utilisés</h2>
      <ul>
        <li>
          <strong>Recherche de médicament</strong> : le mot saisi est envoyé à notre base de données
          pour trouver les résultats. Nous ne l'enregistrons pas dans nos tables, mais il peut
          apparaître temporairement dans les journaux techniques de notre hébergeur. Il peut révéler
          un besoin de santé : n'y tapez pas d'informations personnelles.
        </li>
        <li>
          <strong>Zone</strong> : la zone choisie (ou déduite de votre position) est envoyée pour
          afficher les pharmacies de cette zone.
        </li>
        <li>
          <strong>Carte</strong> : les fonds de carte viennent d'OpenStreetMap. Votre appareil les
          télécharge directement ; OpenStreetMap reçoit donc votre adresse IP et la partie de carte
          affichée. La recherche d'un lieu sur la carte envoie le texte saisi au service Nominatim
          d'OpenStreetMap.
        </li>
        <li>
          <strong>Itinéraire</strong> : si vous le demandez, Google Maps s'ouvre avec la position de
          la pharmacie. Google applique alors ses propres règles de confidentialité.
        </li>
        <li>
          <strong>Appel</strong> : l'application ouvre le composeur de votre téléphone ; l'appel
          passe par votre opérateur.
        </li>
        <li>
          <strong>Polices de caractères</strong> : le site et l'application les chargent depuis
          Google Fonts, qui reçoit votre adresse IP.
        </li>
        <li>
          <strong>Mise à jour</strong> : l'application Android distribuée par Google Play est mise à
          jour par Google Play. Les versions 1.0.53 et antérieures, installées hors de Google Play,
          interrogent GitHub pour savoir si une nouvelle version existe.
        </li>
      </ul>
      <p>
        Comme pour tout site, nos prestataires d'hébergement reçoivent l'adresse IP et le type
        d'appareil à chaque requête et peuvent les garder dans leurs journaux techniques, pour la
        sécurité et le bon fonctionnement du service.
      </p>

      <h2>6. Pourquoi nous pouvons traiter ces données</h2>
      <ul>
        <li>
          Mesure d'audience, position GPS et signalements : votre consentement, que vous donnez et
          retirez librement. Refuser ne vous prive d'aucune fonction.
        </li>
        <li>
          Recherche, zone, carte et journaux techniques : ils sont nécessaires pour vous fournir le
          service que vous demandez et pour le protéger.
        </li>
      </ul>

      <h2>7. Durées de conservation</h2>
      <ul>
        <li>
          Mesure d'audience : 13 mois après la dernière mesure reçue pour cet identifiant ; chaque
          geste enregistré est supprimé 13 mois après sa date.
        </li>
        <li>
          Signalements : supprimés 12 mois après leur envoi ; ceux qui n'ont pas été traités sont
          supprimés après 6 mois.
        </li>
        <li>
          Journaux techniques des prestataires : selon leurs propres règles, généralement quelques
          jours à quelques semaines.
        </li>
        <li>Données sur votre téléphone : jusqu'à ce que vous les effaciez.</li>
      </ul>
      <p>
        Une purge quotidienne supprime de notre base les mesures d'audience et les signalements
        arrivés à échéance.
      </p>

      <h2>8. Qui reçoit ces données</h2>
      <p>
        Seuls les administrateurs de PharmaGarde (EBENE SERVICES) ont accès aux mesures et aux
        signalements, avec un compte protégé. Nous ne vendons, ne louons et ne partageons aucune
        donnée à des fins publicitaires. Nos prestataires techniques ne traitent les données que
        pour faire fonctionner le service :
      </p>
      <ul>
        <li>Supabase (base de données et connexion des administrateurs) ;</li>
        <li>Cloudflare (hébergement du site) ;</li>
        <li>OpenStreetMap Foundation (cartes et recherche de lieux) ;</li>
        <li>
          Google (distribution et mises à jour de l'application Android par Google Play, polices de
          caractères, et Google Maps si vous demandez un itinéraire) ;
        </li>
        <li>GitHub (versions Android 1.0.53 et antérieures, installées hors de Google Play).</li>
      </ul>
      <p>
        Ces prestataires sont établis hors du Togo (principalement aux États-Unis et au Royaume-Uni)
        et leurs serveurs peuvent se trouver dans d'autres pays. Les données qui leur parviennent
        sont donc transférées hors du Togo. Nous limitons ces transferts au strict nécessaire ; les
        formalités prévues par la loi pour ces transferts sont en cours auprès de l'IPDCP. Nous
        pouvons aussi être tenus de communiquer des données aux autorités lorsque la loi l'exige.
      </p>

      <h2>9. Vos droits</h2>
      <p>
        Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement, et vous
        opposer à leur traitement. Vous pouvez retirer votre consentement à tout moment, sans que
        cela remette en cause ce qui a été fait avant.
      </p>
      <p>
        Comme nous ne connaissons pas votre identité, indiquez dans votre demande l'identifiant
        affiché dans{" "}
        <Link to="/about" className="font-semibold text-primary underline">
          À propos
        </Link>{" "}
        (si vous avez accepté la mesure d'audience), ou la date, la pharmacie et le contenu d'un
        signalement. Écrivez à <Mail />. Nous répondons dans un délai d'un mois. Nous pouvons vous
        poser une question pour vérifier que la demande vient bien de l'appareil concerné.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à
        l'Instance de protection des données à caractère personnel (IPDCP) du Togo.
      </p>

      <h2>10. Sécurité</h2>
      <p>
        Les échanges sont chiffrés (HTTPS). L'accès à la base est limité par des règles strictes :
        le public ne peut ni lire les mesures, ni lire les signalements. Les comptes administrateurs
        sont protégés par mot de passe. Aucun système n'est infaillible ; en cas de violation de
        données présentant un risque, nous en informerons l'IPDCP et, si nécessaire, les personnes
        concernées, comme la loi le prévoit.
      </p>

      <h2>11. Mineurs</h2>
      <p>
        PharmaGarde peut être consulté par tous. Si vous avez moins de 18 ans, demandez l'accord
        d'un parent avant d'accepter la mesure d'audience ou d'envoyer un signalement.
      </p>

      <h2>12. Autorisations de l'application Android</h2>
      <ul>
        <li>Internet : afficher les pharmacies et les gardes à jour.</li>
        <li>
          Localisation (approximative et précise) : trouver les pharmacies proches de vous,
          seulement si vous l'acceptez.
        </li>
      </ul>

      <h2>13. Modifications</h2>
      <p>
        Nous pouvons modifier cette politique, par exemple si l'application évolue. La date de mise
        à jour figure en haut de la page. Si un changement concerne ce que vous avez accepté, nous
        vous redemanderons votre accord.
      </p>

      <p className="mt-6 text-xs text-muted-foreground">
        Voir aussi les{" "}
        <Link to="/cgu" className="underline">
          conditions générales d'utilisation
        </Link>
        .
      </p>
    </LegalPage>
  );
}
