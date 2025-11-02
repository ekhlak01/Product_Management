import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"

import "../node_modules/@fortawesome/fontawesome-free/css/all.css"
import "../node_modules/@fortawesome/fontawesome-free/js/all.js"
import { Provider } from 'react-redux'
import store from './redux/store.js'



createRoot(document.getElementById('root')).render(
    <Provider store={store}>
       <App />
    </Provider>
    
)
