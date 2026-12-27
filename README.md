# petriad.com

Site public de PetRiad : page d'accueil, politique de confidentialité, suppression de compte, mentions légales et conditions d'utilisation. Site statique (HTML et CSS, sans build), hébergé sur GitHub Pages.

| Fichier | Adresse |
|---|---|
| `index.html` | https://petriad.com/ |
| `confidentialite.html` | https://petriad.com/confidentialite.html |
| `confidentialite.html#suppression` | https://petriad.com/confidentialite.html#suppression |
| `confidentialite.html#mentions` | https://petriad.com/confidentialite.html#mentions |
| `cgu.html` | https://petriad.com/cgu.html |
| `img/` | Captures de l'app (fiches des stores), logo, icônes |
| `CNAME` | Domaine de GitHub Pages (`petriad.com`) |

**Adresses à donner aux stores**

- Google Play Console > Contenu de l'application > Règles de confidentialité : `https://petriad.com/confidentialite.html`
- Google Play Console > Sécurité des données > Suppression des données : `https://petriad.com/confidentialite.html#suppression`
- App Store Connect > Confidentialité de l'app : `https://petriad.com/confidentialite.html`

## À compléter avant la publication sur les stores

Les textes juridiques sont ceux de l'app (`src/legal/legal.ts`, version `2026-12`). Les champs encore inconnus sont surlignés en jaune sur le site (balises `<mark class="todo">`) :

- la raison sociale ;
- l'adresse du siège ;
- le numéro de récépissé CNDP.

La ligne « Texte en cours de relecture juridique. » reste affichée tant que l'avocat n'a pas relu les textes, comme dans l'app. Quand un texte change, il faut le changer aussi dans l'app et monter la version (`TERMS_VERSION`).

## Lien d'installation : `https://petriad.com/app`

`app/index.html` envoie les téléphones vers leur magasin. Il y a un interrupteur par magasin, en haut du fichier, sur la balise `<html>` : `data-android` et `data-ios`.

- `"off"` (valeur actuelle) : la page affiche « Bientôt disponible », sans redirection.
- `"on"` : à mettre seulement quand l'app est publique dans ce magasin.

L'accueil et les pieds de page des autres pages affichent aussi « Bientôt sur Google Play / l'App Store » : à changer en même temps.

## Voir le site en local

```powershell
python -m http.server 8765
```

Puis ouvrir http://localhost:8765.

## Mise en ligne sur petriad.com (à faire une seule fois)

### 1. Activer GitHub Pages

1. Sur GitHub, ouvrir le dépôt `petriad/petriad-website` > **Settings** > **Pages**.
2. **Source** : « Deploy from a branch ». **Branch** : `main`, dossier `/ (root)`. Enregistrer.
3. **Custom domain** : `petriad.com` (déjà rempli grâce au fichier `CNAME`).

### 2. Vérifier le domaine (protège contre la prise de contrôle du domaine)

1. GitHub, en haut à droite > **Settings** (du compte) > **Pages** > **Add a domain** > `petriad.com`.
2. GitHub affiche un enregistrement TXT (nom `_github-pages-challenge-petriad`, une valeur). L'ajouter dans la zone DNS OVH (étape 3), puis cliquer sur **Verify**.

### 3. Zone DNS chez OVH

OVH > Web Cloud > Noms de domaine > `petriad.com` > **Zone DNS**.

**Ne pas toucher** aux enregistrements MX, à `MS=…` ni au TXT `v=spf1 …` : ils servent aux e-mails (Outlook et Scaleway).

**Supprimer :**

| Domaine | Type | Valeur |
|---|---|---|
| `petriad.com` | A | `213.186.33.5` (page d'attente OVH) |
| `www.petriad.com` | A | `213.186.33.5` |
| `www.petriad.com` | TXT | `3\|welcome` |
| `petriad.com` | TXT | `1\|www.petriad.com` |

**Ajouter :**

| Sous-domaine | Type | Cible |
|---|---|---|
| (vide) | A | `185.199.108.153` |
| (vide) | A | `185.199.109.153` |
| (vide) | A | `185.199.110.153` |
| (vide) | A | `185.199.111.153` |
| (vide) | AAAA | `2606:50c0:8000::153` |
| (vide) | AAAA | `2606:50c0:8001::153` |
| (vide) | AAAA | `2606:50c0:8002::153` |
| (vide) | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `petriad.github.io.` |
| `_github-pages-challenge-petriad` | TXT | la valeur donnée par GitHub (étape 2) |

Le sous-domaine `api` (API sur Scaleway) n'est pas concerné.

### 4. Activer le HTTPS

La propagation DNS prend de quelques minutes à quelques heures. Quand GitHub affiche « DNS check successful » dans **Settings** > **Pages**, cocher **Enforce HTTPS** (le certificat peut prendre jusqu'à une heure).

### 5. Vérifier

- https://petriad.com et https://www.petriad.com affichent le site (www redirige vers petriad.com).
- https://petriad.com/confidentialite.html#suppression ouvre la section de suppression de compte.

## Mettre à jour le site

Chaque changement passe par une branche et une pull request. Dès que la pull request est fusionnée dans `main`, GitHub Pages republie le site (une à deux minutes).
