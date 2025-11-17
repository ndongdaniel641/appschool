
import './App.scss'
import { useTranslation } from 'react-i18next';
import ProductForm from './components/activities/product/productForm';

function App() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <>
    <div style={{ padding: '20px' }}>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
      <div>
        <button onClick={() => changeLanguage('en')} style={{ marginRight: '10px' }}>
          English
        </button>
        <button onClick={() => changeLanguage('fr')}>
          Français
        </button>
      </div>
      <p>{t('button')}</p>

      <ProductForm />
    </div>
    </>
  )
}

export default App
