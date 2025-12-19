# 🚀 Guida al Deploy - Bite Me

Questa guida ti aiuterà a deployare il sito Bite Me su diverse piattaforme.

## 📋 Pre-requisiti

Prima di deployare, assicurati che:
- ✅ Il progetto funzioni correttamente in locale (`npm run dev`)
- ✅ Non ci siano errori nel build (`npm run build`)
- ✅ Hai un account sulla piattaforma di deploy scelta

## 🌐 Opzione 1: Vercel (CONSIGLIATO)

Vercel è la soluzione migliore per progetti React + Vite.

### Step by Step

1. **Installa Vercel CLI** (se non già fatto)
```bash
npm install -g vercel
```

2. **Login a Vercel**
```bash
vercel login
```

3. **Deploy il Progetto**
```bash
# Dalla directory bite-me
vercel
```

4. **Segui le istruzioni**
- Set up and deploy? **Y**
- Which scope? Seleziona il tuo account
- Link to existing project? **N**
- What's your project's name? **bite-me**
- In which directory? **.**
- Override settings? **N**

5. **Deploy in Produzione**
```bash
vercel --prod
```

### ✅ Vantaggi Vercel
- Deploy automatico da Git
- HTTPS gratis
- CDN globale
- Zero configurazione
- Preview deploys per ogni branch

---

## 🔷 Opzione 2: Netlify

### Step by Step

1. **Installa Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login a Netlify**
```bash
netlify login
```

3. **Build il Progetto**
```bash
npm run build
```

4. **Deploy**
```bash
netlify deploy
```

5. **Deploy in Produzione**
```bash
netlify deploy --prod
```

### Configurazione netlify.toml
Crea un file `netlify.toml` nella root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 📦 Opzione 3: GitHub Pages

### Setup

1. **Installa gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Aggiungi script in package.json**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Configura vite.config.js**
```javascript
export default {
  base: '/bite-me/', // Sostituisci con il nome del tuo repo
}
```

4. **Deploy**
```bash
npm run deploy
```

5. **Abilita GitHub Pages**
- Vai su Settings > Pages
- Source: gh-pages branch
- Salva

---

## ☁️ Opzione 4: AWS S3 + CloudFront

### Step by Step

1. **Build il Progetto**
```bash
npm run build
```

2. **Installa AWS CLI**
```bash
# macOS
brew install awscli

# Configura
aws configure
```

3. **Crea un Bucket S3**
```bash
aws s3 mb s3://bite-me-website
```

4. **Abilita Static Website Hosting**
```bash
aws s3 website s3://bite-me-website --index-document index.html --error-document index.html
```

5. **Upload Files**
```bash
aws s3 sync dist/ s3://bite-me-website --acl public-read
```

6. **Setup CloudFront** (opzionale ma consigliato)
- Crea una distribuzione CloudFront
- Origin: il tuo bucket S3
- Default Root Object: index.html

---

## 🐳 Opzione 5: Docker

### Dockerfile

Crea un `Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
}
```

### Build e Run

```bash
# Build
docker build -t bite-me .

# Run
docker run -p 8080:80 bite-me
```

---

## 🔧 Configurazioni Post-Deploy

### 1. Custom Domain

#### Vercel
```bash
vercel domains add yourdomain.com
```

#### Netlify
- Vai su Domain Settings
- Add custom domain
- Segui le istruzioni DNS

### 2. Environment Variables

Crea un file `.env.production`:

```env
VITE_API_URL=https://api.biteme.it
VITE_GOOGLE_ANALYTICS=G-XXXXXXXXXX
```

**IMPORTANTE**: Non committare mai file `.env` con chiavi sensibili!

### 3. Analytics Setup

Aggiungi Google Analytics in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## ✅ Checklist Pre-Deploy

- [ ] Build funziona senza errori (`npm run build`)
- [ ] Tutti i link funzionano
- [ ] Immagini caricate correttamente
- [ ] Responsive testato su mobile/tablet
- [ ] Meta tags SEO configurati
- [ ] Performance Lighthouse > 90
- [ ] HTTPS abilitato
- [ ] Domain configurato
- [ ] Analytics installato

---

## 🐛 Troubleshooting

### Errore: "Failed to build"
```bash
# Pulisci cache e reinstalla
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Errore: "Blank page after deploy"
- Controlla la console del browser per errori
- Verifica il base path in `vite.config.js`
- Assicurati che i redirect siano configurati

### Errore: "404 on refresh"
- Configura redirects per SPA
- Vercel/Netlify: automatico
- Nginx: usa `try_files`

---

## 📊 Monitoring Post-Deploy

### Tools Consigliati

1. **Google Analytics**: Traffico e comportamento utenti
2. **Google Search Console**: SEO e indicizzazione
3. **Hotjar**: Heatmaps e user behavior
4. **Sentry**: Error tracking
5. **Lighthouse CI**: Performance monitoring

---

## 🔄 Continuous Deployment

### GitHub Actions

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
```

---

## 📞 Supporto

Per problemi di deploy:
- Email: support@biteme.it
- Discord: Bite Me Dev Community

---

**Buon Deploy! 🚀**

Ultimo aggiornamento: 19 Dicembre 2024
