import ReactDOM from 'react-dom/client'
import App from './app/App.jsx'
import './index.css'
import "./i18n.js"
import { BrowserRouter } from 'react-router'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
