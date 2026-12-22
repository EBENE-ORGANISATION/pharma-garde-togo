-- Double authentification obligatoire pour l'administration.
-- is_admin() exige une session « aal2 » (mot de passe + second facteur). Toutes les
-- politiques RLS et les RPC d'administration passent par cette fonction.
--
-- NE PAS APPLIQUER avant que l'administrateur ait activé son second facteur sur /admin,
-- sinon plus personne n'a les droits. À contrôler juste avant (attendu : 1 ligne, totp) :
--   select f.factor_type, f.created_at
--     from auth.mfa_factors f join public.admin_users a on a.user_id = f.user_id
--    where f.status = 'verified';

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
     and exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- Retour arrière :
--   create or replace function public.is_admin() returns boolean
--   language sql stable security definer set search_path = public
--   as $$ select exists (select 1 from public.admin_users where user_id = auth.uid()); $$;

-- Téléphone cassé, clé de secours gardée : la rentrer dans une nouvelle appli de codes.
--
-- Téléphone perdu ou volé (même si la clé a été gardée). Supprimer seulement le facteur
-- permettrait à qui connaît le mot de passe d'activer le sien. Dans l'ordre :
--   1. noter puis suspendre les droits :
--        select user_id from public.admin_users;
--        delete from public.admin_users where user_id = '<ID>';
--   2. changer le mot de passe du compte ;
--   3. delete from auth.mfa_factors where user_id = '<ID>';
--      delete from auth.sessions    where user_id = '<ID>';
--   4. se reconnecter sur /admin et réactiver la double authentification
--      (la page affiche ensuite « pas les droits », c'est normal) ;
--   5. attendre l'expiration des jetons déjà émis (JWT expiry, 1 heure par défaut) ;
--   6. vérifier l'heure de création du facteur (requête du haut, sur auth.mfa_factors seul),
--      puis : insert into public.admin_users (user_id) values ('<ID>');
