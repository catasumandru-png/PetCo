# Déploiement Pet Co

## Vercel
1. Importer le dépôt `catasumandru-png/PetCo` dans Vercel.
2. Framework Preset : **Other**. Root Directory : `./`. Laisser Build Command et Output Directory vides.
3. Déployer : `index.html` est servi directement.

## Supabase
1. Créer un projet Supabase.
2. Copier Project URL et clé `anon`/publishable dans `supabase-config.js` (`url`, `anonKey`). Ne jamais utiliser la clé `service_role` côté navigateur.
3. Exécuter `supabase-schema.sql` dans SQL Editor.
4. Ajouter le domaine Vercel dans Authentication > URL Configuration.
5. Redéployer le site.

Sans configuration Supabase, la connexion locale est une démonstration limitée à ce navigateur. Avec Supabase, l'authentification et le profil sont gérés dans le cloud.

## Limites matérielles
La caméra, le GPS, la position, les activités, la batterie et les alertes sont simulés. Le flux vidéo réel, le GPS réel, les notifications push et les données de capteurs nécessitent l'API ou le protocole du collier Pet Co.
