# Tech Oracle

A visually delightful web application that reveals random technology-related words with a captivating card shuffle animation.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ERROR-SIDDH/acm-arcade-Dumshalarts)

## About The Project

Tech Oracle is a visually captivating, single-page web application designed to delight users with a moment of interactive discovery. The core experience centers around revealing a random technology-related term through an elegant and playful card shuffle animation.

The application features a stunning, subtly animated mesh gradient background, creating a modern and immersive atmosphere. The main UI consists of a title styled with a whimsical, illustrative font, a brief descriptive text, and a primary call-to-action button. Upon clicking this button, a deck of cards animates into view, performs a dynamic shuffling sequence, and resolves into a single, beautifully designed card. This card then flips over to reveal the tech word. The button then intelligently updates to allow the user to trigger the animation again.

The entire experience is crafted to be seamless, responsive, and visually polished, utilizing Framer Motion for fluid animations and Shadcn/ui for high-quality, accessible components.

### Key Features

*   **Interactive Card Animation:** A dynamic and engaging card shuffle and reveal animation.
*   **Random Word Generation:** Discovers a new technology-related word with every shuffle.
*   **Stunning Visuals:** Features an animated mesh gradient background and an illustrative design style.
*   **Fully Responsive:** Provides a seamless experience on both mobile and desktop devices.
*   **Modern Tech Stack:** Built with high-performance, modern web technologies for a smooth user experience.

## Technology Stack

This project is built with a modern, robust, and scalable technology stack:

*   **Framework:** [React](https://react.dev/)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Deployment:** [Cloudflare Workers](https://workers.cloudflare.com/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have [Bun](https://bun.sh/) installed on your machine.

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/tech-oracle.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd tech-oracle
    ```
3.  Install dependencies:
    ```sh
    bun install
    ```

## Development

To run the application in development mode, use the following command. This will start a local development server with hot-reloading.

```sh
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Available Scripts

*   `bun run dev`: Starts the development server.
*   `bun run build`: Creates a production-ready build of the application.
*   `bun run lint`: Lints the codebase to check for errors.
*   `bun run deploy`: Deploys the application to Cloudflare.

## Deployment

This project is configured for seamless deployment to the Cloudflare network.

To deploy your application, simply run the following command:

```sh
bun run deploy
```

This will build the application and deploy it using the Wrangler CLI.

Alternatively, you can deploy directly from your GitHub repository with a single click.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/ERROR-SIDDH/acm-arcade-Dumshalarts)

## License

Distributed under the MIT License. See `LICENSE` for more information.