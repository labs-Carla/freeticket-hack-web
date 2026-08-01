import { RouterProvider } from 'react-router-dom'
import { AppProviders } from './providers'
import { router } from './routes'

/** Composition root — providers wrap the router, nothing else. */
export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}
