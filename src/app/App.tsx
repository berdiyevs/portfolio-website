import { AppProviders } from './providers'
import { HomePage } from '../pages/home'
import './styles/global.css'

function App() {
  return (
    <AppProviders>
      <HomePage />
    </AppProviders>
  )
}

export default App
