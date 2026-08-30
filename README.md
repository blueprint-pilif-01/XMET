# XMET Aluminium Fence and Gate Configurator

XMET is a responsive product website and guided quote configurator for aluminium fences and gates. It helps customers define the technical scope of a project and submit a structured request that the sales team can evaluate without a long initial exchange.

## Problem it solves

Fence and gate enquiries are difficult to price when dimensions, finishes, access requirements, and optional equipment arrive as incomplete messages. XMET collects those choices in a consistent seven-step workflow, producing a clearer brief for the customer and the supplier.

## Main experience

### Product website

- Product and company introduction
- Completed-project gallery
- Explanation of the ordering and installation process
- Customer testimonials and conversion-focused calls to action
- Responsive presentation for desktop and mobile visitors

### Seven-step configurator

1. Lamella shape, size, and spacing
2. RAL colour selection with visual reference
3. Fence panel quantities and dimensions
4. Vehicle gate type, dimensions, and automation option
5. Pedestrian gate dimensions, opening direction, lock, and handle options
6. Preferred installation period
7. Customer contact details and quote submission

The completed request is converted into a structured project summary and submitted to the XMET sales address through FormSubmit.

## Technology

- React 18
- TypeScript
- Vite 5
- React Router 6
- Tailwind CSS
- Framer Motion
- Radix UI primitives
- React Hook Form and Zod
- OGL for the animated visual background

## Repository structure

```text
XMET/
|-- public/                     Static images and media
|-- src/
|   |-- components/
|   |   |-- configurator/      Individual configurator steps
|   |   |-- sections/          Landing-page sections
|   |   `-- ui/                Shared interface primitives
|   |-- constants/             Configurator labels
|   |-- data/                  RAL colour catalogue
|   |-- pages/                 Landing and configurator routes
|   |-- App.tsx                Application routes and shared layout
|   `-- main.tsx               Application entry point
|-- index.html                 Metadata and analytics integration points
`-- package.json               Scripts and dependencies
```

## Local development

### Requirements

- Node.js 18 or newer
- npm

### Setup

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173` by default.

## Production build

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/` and can be deployed to a static hosting service. The host must route unknown paths to `index.html` so that `/configurator` works when opened directly.

## Configuration notes

- Replace `YOUR_CLARITY_ID` and `YOUR_GA_ID` in `index.html` before enabling Microsoft Clarity or Google Analytics.
- Confirm the FormSubmit recipient and activation status before production use.
- Review company contact details, legal text, product images, and RAL references before deployment.
- Never commit private credentials or customer data.

## License

This is proprietary software developed for XMET. No licence is granted for reuse, redistribution, or commercial deployment.

