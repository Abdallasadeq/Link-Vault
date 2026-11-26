# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Libraries & Their Usage

- React Router DOM: Used to navigate between the different pages of Link Vault.

- Axios: Used to send HTTP requests and communicate with the backend API.

- Zustand: Used to manage shared application state, such as saved links and favorites.

- Formik: Used to manage forms for adding and editing links.

- Yup: Used to validate form data, including link titles and URLs.

- Tailwind CSS: Used to style the application and build responsive layouts.

- React Icons: Used to display icons throughout the user interface.