# Pet Co — application web

Application issue de la maquette Pet Co. Le projet est un site statique prêt à être déployé sur Vercel.

## Déploiement Vercel + Supabase

Dans Vercel → Project → Settings → Environment Variables, ajoutez :

- `SUPABASE_URL` : Project URL affichée dans Supabase → Project Settings → API.
- `SUPABASE_ANON_KEY` : clé publique `anon` (legacy) ou `publishable` du même projet.

Ajoutez les deux variables aux environnements **Production**, **Preview** et **Development** selon vos besoins, puis redéployez.

Configuration Vercel :
- Framework Preset : Other
- Build Command : `npm run build`
- Output Directory : `dist`
- Install Command : laisser la valeur par défaut (aucune dépendance à installer).

Le script `scripts/build.js` génère `dist/supabase-config.js` à partir des variables d'environnement. La clé anon/publishable est une clé publique prévue pour le navigateur ; elle doit toujours être protégée par les règles RLS. Ne jamais utiliser la clé `service_role` dans le navigateur ou dans les variables exposées au client.

## Configuration Supabase

1. Créez un projet Supabase.
2. Copiez le Project URL et la clé anon/publishable dans Vercel.
3. Dans Supabase → SQL Editor, exécutez `supabase-schema.sql`.
4. Dans Authentication → URL Configuration, ajoutez l'URL de déploiement Vercel dans les Redirect URLs et configurez le Site URL.
5. Activez les fournisseurs d'authentification souhaités. Si la confirmation par e-mail est activée, l'utilisateur doit confirmer son adresse avant de se connecter.
6. Redéployez Vercel après l'ajout ou la modification des variables.

## Fonctionnalités et limites actuelles

- Interface, navigation, tableau de bord, profil, galerie, caméra et carte issus de la maquette.
- Supabase Auth et synchronisation du profil utilisateur lorsque les variables sont configurées.
- Sans variables Supabase, l'application reste en mode démo local.
- Le flux vidéo, le GPS, la batterie, les alertes et les activités du collier restent simulés. Le matériel réel nécessitera son API/protocole et une intégration dédiée.

## Sécurité

Le schéma SQL active Row Level Security sur les tables et limite l'accès aux données au propriétaire authentifié. N'ajoutez aucune clé secrète ou service_role au dépôt GitHub.
