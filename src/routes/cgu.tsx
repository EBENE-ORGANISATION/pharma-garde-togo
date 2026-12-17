import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, Mail } from "@/components/LegalPage";

export const Route = createFileRoute("/cgu")({
  head: () => ({ meta: [{ title: "Conditions générales d'utilisation — PharmaGarde" }] }),
  component: CguPage,
});

function CguPage() {
  return (
    <LegalPage title="Conditions générales d'utilisation" updated="28 novembre 2026">
      <h2>1. Éditeur</h2>
      <p>
        PharmaGarde est édité par EBENE SERVICES, SARL unipersonnelle (SARLU), RCCM
        TG-LFW-01-2026-B13-00075, Adawlato, Lomé (Togo). Contact : <Mail />.
      </p>
      <p>
        Hébergement : Cloudflare, Inc. (site web) et Supabase, Inc. (base de données), États-Unis.
      </p>

      <h2>2. Objet et acceptation</h2>
      <p>
        Ces conditions encadrent l'utilisation de PharmaGarde, sur le site web et dans l'application
        Android. PharmaGarde permet de consulter les pharmacies du Togo, leurs gardes et horaires,
        une carte, des numéros d'urgence et une liste de médicaments, et de signaler une erreur. En
        utilisant PharmaGarde, vous acceptez ces conditions. Si vous ne les acceptez pas, n'utilisez
        pas le service.
      </p>

      <h2>3. Accès au service</h2>
      <p>
        PharmaGarde est gratuit et sans compte. Les frais de connexion Internet et d'appel restent à
        votre charge, selon votre opérateur. L'espace d'administration est réservé aux personnes
        habilitées par l'éditeur.
      </p>

      <h2>4. Informations indicatives — pas d'avis médical</h2>
      <ul>
        <li>
          Les gardes, horaires, adresses, positions et numéros proviennent de sources publiques et
          de contributions. Ils peuvent être incomplets, en retard ou erronés.{" "}
          <strong>Appelez la pharmacie pour confirmer avant de vous déplacer.</strong>
        </li>
        <li>
          La liste des médicaments s'appuie sur la Liste nationale des médicaments essentiels
          (LNME). Elle n'indique pas si un médicament est disponible dans une pharmacie, et ne
          constitue ni une prescription ni un conseil médical.
        </li>
        <li>
          PharmaGarde ne remplace pas un médecin ou un pharmacien. Ne commencez, n'arrêtez et ne
          modifiez aucun traitement sur la seule base de l'application.
        </li>
        <li>
          <strong>En cas d'urgence vitale, appelez immédiatement les secours</strong> avec les
          numéros affichés dans l'application, sans attendre une réponse de PharmaGarde.
        </li>
        <li>
          PharmaGarde est un service indépendant. Il n'est ni l'Ordre des pharmaciens, ni le
          ministère de la Santé, ni une pharmacie, et ne vend aucun médicament.
        </li>
      </ul>

      <h2>5. Vos engagements</h2>
      <p>Vous vous engagez à utiliser PharmaGarde de façon loyale. Il est interdit :</p>
      <ul>
        <li>d'envoyer des signalements faux, injurieux, diffamatoires ou publicitaires ;</li>
        <li>
          d'écrire dans un signalement des données personnelles (les vôtres ou celles d'autrui) ou
          des informations de santé ;
        </li>
        <li>
          de perturber le service : envois automatisés ou massifs, tentative d'accès non autorisé,
          contournement des protections, extraction massive des données ;
        </li>
        <li>d'utiliser PharmaGarde à des fins contraires à la loi togolaise.</li>
      </ul>
      <p>
        Certains de ces actes peuvent constituer des infractions au regard de la loi n° 2018-026 du
        7 décembre 2018 sur la cybersécurité et la lutte contre la cybercriminalité et des textes
        qui l'ont modifiée.
      </p>

      <h2>6. Signalements</h2>
      <p>
        Les signalements sont vérifiés avant toute modification ; l'éditeur reste libre de les
        retenir ou non, sans avoir à se justifier. En envoyant un signalement, vous autorisez
        l'éditeur, gratuitement et pour la durée d'existence du service, à utiliser l'information
        transmise pour corriger les données de PharmaGarde, y compris en rendant publique une
        position de pharmacie proposée. Un signalement abusif peut être supprimé.
      </p>

      <h2>7. Propriété intellectuelle</h2>
      <p>
        Le nom PharmaGarde, le logo, l'interface et les textes appartiennent à l'éditeur ou sont
        utilisés avec autorisation. Toute reproduction ou réutilisation non autorisée est interdite.
        Les fonds de carte sont © les contributeurs d'OpenStreetMap, sous licence Open Database
        License (ODbL). Les données publiques utilisées restent soumises aux droits de leurs
        auteurs.
      </p>

      <h2>8. Disponibilité</h2>
      <p>
        L'éditeur fait de son mieux pour que PharmaGarde soit accessible à toute heure, mais ne peut
        le garantir. Le service peut être interrompu pour maintenance, mise à jour, panne d'un
        prestataire ou du réseau. L'application peut afficher les dernières données enregistrées
        lorsqu'il n'y a pas de connexion : vérifiez alors leur date. L'éditeur peut faire évoluer,
        suspendre ou arrêter tout ou partie du service.
      </p>

      <h2>9. Responsabilité</h2>
      <p>
        Dans les limites permises par la loi, l'éditeur n'est pas responsable des dommages résultant
        d'une information inexacte ou périmée, d'une pharmacie fermée, d'une indisponibilité du
        service, ou d'une utilisation de PharmaGarde contraire à ces conditions. Il ne répond pas
        des services tiers ouverts depuis l'application (Google Maps, composeur, opérateur). Ces
        limites ne s'appliquent pas en cas de faute lourde ou intentionnelle de l'éditeur, ni
        lorsque la loi interdit de les écarter.
      </p>

      <h2>10. Données personnelles</h2>
      <p>
        Le traitement de vos données est décrit dans la{" "}
        <Link to="/confidentialite" className="font-semibold text-primary underline">
          politique de confidentialité
        </Link>
        .
      </p>

      <h2>11. Modifications des conditions</h2>
      <p>
        L'éditeur peut modifier ces conditions. La version en vigueur est celle publiée dans
        l'application, avec sa date de mise à jour. Nous vous informerons des changements importants
        dans l'application et vous demanderons votre accord lorsque celui-ci est requis.
      </p>

      <h2>12. Droit applicable et litiges</h2>
      <p>
        Ces conditions sont régies par le droit togolais, notamment la loi n° 2017-007 du 22 juin
        2017 relative aux transactions électroniques. En cas de difficulté, écrivez d'abord à{" "}
        <Mail /> pour chercher une solution amiable. À défaut, le litige relève des juridictions
        compétentes de Lomé, sous réserve des règles impératives qui vous seraient plus favorables.
      </p>
    </LegalPage>
  );
}
