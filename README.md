# Task Manager (Vite Project)

## Features

- **Add Tasks**: Quickly add new tasks to your list.
- **View Tasks**: See all your tasks organized by date.
- **Edit & Delete**: Easily update task titles or remove unwanted tasks.
- **Mark as Done**: Toggle tasks as checked/completed.
- **Persistence**: Tasks are automatically saved to your browser's LocalStorage, preserving them between sessions.
- **Notifications**: Real-time feedback for actions (add, edit, delete, check) using toast notifications.
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop and mobile devices.
- **PWA Support**: Installable as a Progressive Web App with offline access and caching.

## Tech Stack

This project uses the following technologies and libraries:

- **Framework**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) for prebuilt accessible components
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**:
  - [Lucide React](https://lucide.dev/)
  - [Hugeicons React](https://hugeicons.com/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Utilities**: `clsx`, `class-variance-authority`, `tailwind-merge`
- **PWA**: [Vite PWA Plugin](https://vite-plugin-pwa.netlify.app/) for offline support and installation

## Setup & Installation

To get this project up and running on your local machine, follow these steps:

1.  **Clone the repository** (if applicable) or navigate to the project directory:

    ```bash
    cd c:/Users/Admin/Desktop/Project/vite-project
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Add PWA support** (if not already done):

    ```bash
    npm install vite-plugin-pwa --save-dev
    ```

4.  **Add Shadcn UI**:
    ```bash
    npx shadcn@latest init
    ```

## Running the App

### Development Mode

To start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```
