import { MemoryRouter } from 'react-router-dom';
import type { PropsWithChildren } from 'react';
import App from '../src/App';


export const pages = [
  {
    "path": "/"
  },
  {
    "path": "/configurator",
    "title": "Configurator garduri | XMET"
  }
];

export function elementFor(path: string) {
  const Router = ({ children }: PropsWithChildren) => <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>;
  return <App RouterComponent={Router} />;
}
