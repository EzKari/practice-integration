import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import { store } from './store.js'
import { Provider } from 'react-redux'
createRoot(document.getElementById('root')).render(
  <Layout>
  <StrictMode>
    <BrowserRouter>
     <Provider store={store}>
    <App />
    </Provider>
    </BrowserRouter>
  </StrictMode>
 </Layout>
)
