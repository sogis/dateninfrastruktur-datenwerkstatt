import {createRoot} from 'react-dom/client';
import '../src/styles/app.css';
import './atkinson.css';
import './guide.css';
import {Guide} from './Guide';

createRoot(document.getElementById('root')!).render(
  <Guide
    fontName="Atkinson Hyperlegible Next"
    variantLabel="Schriftvariante Atkinson Hyperlegible Next"
  />,
);
