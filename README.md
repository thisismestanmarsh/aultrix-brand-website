# Aultrix Brand Website

Premium SaaS brand website for Aultrix, built with Next.js, TypeScript, and Feature-Sliced Design (FSD).

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Architecture**: [Feature-Sliced Design (FSD)](https://feature-sliced.design/)
- **Styling**: Vanilla CSS (Global & Modules)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Project Structure (FSD)

- `src/app`: Application-wide configurations (Next.js App Router).
- `src/views`: Page components (Renamed from 'pages' to avoid Next.js conflict).
- `src/widgets`: Independent UI blocks (Navbar, Hero, Features).
- `src/features`: User-centric features.
- `src/entities`: Business entities.
- `src/shared`: Reusable components, utilities, and assets.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```
