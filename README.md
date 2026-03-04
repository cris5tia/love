# 💌 ¿Cuánto me conoces? — Quiz Romántico

Un mini quiz romántico hecho en Angular con partículas animadas y diseño elegante.

## ✨ Features

- **Quiz interactivo** con 6 preguntas personalizables
- **Partículas animadas** de corazones y estrellas en el fondo
- **Animaciones fluidas** en cada pantalla y opción
- **Resultado personalizado** según el puntaje
- **Diseño elegante y minimalista** — tipografía Cormorant Garamond + Jost
- **Responsive** para móvil y desktop

## 🚀 Correr localmente

```bash
npm install
npm start
```

Abre `http://localhost:4200`

## 📦 Build de producción

```bash
npm run build
```

Los archivos quedan en `dist/amor-quiz/browser/`

## ☁️ Deploy en Vercel (recomendado)

1. Sube el proyecto a GitHub
2. Entra a [vercel.com](https://vercel.com) → **New Project**
3. Importa tu repositorio
4. Configura:
   - **Framework Preset**: Other
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist/amor-quiz/browser`
5. Click **Deploy** 🎉

## ☁️ Deploy en Netlify

1. Sube a GitHub
2. Entra a [netlify.com](https://netlify.com) → **Add new site**
3. Conecta tu repositorio
4. Configura:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/amor-quiz/browser`
5. Click **Deploy** 🎉

## 🎨 Personalizar preguntas

Edita el archivo `src/app/quiz.service.ts`:

```typescript
readonly questions: QuizQuestion[] = [
  {
    id: 1,
    question: '¿Tu pregunta aquí?',
    emoji: '🌹',
    options: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
    correctIndex: 0,  // índice de la respuesta correcta (0-3)
    explanation: 'El mensaje que aparece al responder ✨'
  },
  // ... más preguntas
]
```

## 🛠 Stack

- **Angular 17** (standalone components)
- **SCSS** para estilos
- **Angular Animations** para transiciones
- **Canvas API** para partículas
