import { hydrateRoot, createRoot } from 'react-dom/client';
import 'glisse/styles.css';
import './styles.css';
import { App } from './App';
import { BioApp } from './BioApp';

const root = document.getElementById('root')!;
const page = document.documentElement.dataset.page === 'bio' ? <BioApp /> : <App />;
if (root.hasChildNodes()) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}
