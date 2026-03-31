# Politique de Sécurité - Gada Fitness

## Informations de Sécurité

### Signaler une Vulnérabilité

Si vous découvrez une vulnérabilité de sécurité, veuillez envoyer un email à **[email sécurité à définir]** au lieu d'utiliser le suivi de problèmes public.

### Pratiques de Sécurité

1. **Dépendances**
   - Mise à jour régulière des dépendances npm
   - Scan avec `npm audit` avant la production
   - Utilisation de versions stables et testées

2. **Données Sensibles**
   - Les secrets sont stockés dans des variables d'environnement (.env.local)
   - Jamais de secrets dans le JavaScript du frontend
   - Le formulaire de contact utilise mailto pour éviter de traiter des données côté serveur

3. **Frontend**
   - React et toutes les dépendances sont à jour
   - ESLint configuré pour appliquer les bonnes pratiques
   - Tailwind CSS pour éviter les vulnérabilités CSS

4. **Déploiement**
   - Build optimisé avec Vite
   - Compression des assets
   - Headers de sécurité à configurer sur le serveur (CSP, X-Frame-Options, etc.)

5. **Fichiers Ignorés**
   - `.env.local` (variables d'environnement locales)
   - `node_modules/`
   - `dist/`
   - Identifiants de session

## En cas de Sécurité Incertaine

Veuillez consulter la documentation de sécurité de:
- React: https://react.dev/learn/security
- Vite: https://vitejs.dev/guide/ssr.html#security-considerations
- npm audit: https://docs.npmjs.com/cli/v9/commands/npm-audit
