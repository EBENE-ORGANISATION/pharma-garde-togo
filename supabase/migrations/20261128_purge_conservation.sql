-- Durées de conservation annoncées dans la politique de confidentialité (/confidentialite).
-- À appliquer en production (SQL Editor ou supabase db push). Le premier passage traite
-- aussi le stock existant.
--   app_usage     : supprimé 13 mois après la dernière utilisation (last_seen)
--   app_events    : supprimé 13 mois après sa date (created_at)
--   signalements  : supprimé 12 mois après l'envoi ; non traité ('nouveau') après 6 mois

create or replace function public.purger_donnees_expirees()
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.app_events where created_at < now() - interval '13 months';
  delete from public.app_usage where last_seen < now() - interval '13 months';
  delete from public.signalements
   where created_at < now() - interval '12 months'
      or (statut = 'nouveau' and created_at < now() - interval '6 months');
$$;

revoke execute on function public.purger_donnees_expirees() from public, anon, authenticated;

-- Tous les jours à 03:15 UTC (= heure de Lomé).
select cron.unschedule(jobid) from cron.job where jobname = 'purge-conservation';
select cron.schedule('purge-conservation', '15 3 * * *', 'select public.purger_donnees_expirees()');

-- Vérification après application :
--   select public.purger_donnees_expirees();
--   select jobname, schedule, active from cron.job where jobname = 'purge-conservation';
--   select status, start_time from cron.job_run_details
--    where jobid = (select jobid from cron.job where jobname = 'purge-conservation')
--    order by start_time desc limit 5;

-- Procédure d'effacement sur demande (droit d'effacement), à lancer dans le SQL Editor
-- (rôle postgres) après avoir vérifié la demande reçue à l'adresse de contact.
-- Remplacer <ID> par l'identifiant fourni par l'utilisateur (affiché dans À propos) :
--   delete from public.app_events   where anon_id = '<ID>';
--   delete from public.app_usage    where anon_id = '<ID>';
--   delete from public.signalements where anon_id = '<ID>';
-- Signalement sans identifiant : le retrouver par date, pharmacie et contenu du message,
-- puis le supprimer par son id. Une position déjà approuvée est devenue la position de la
-- pharmacie (donnée de l'établissement, pas de la personne) et n'est pas concernée.
