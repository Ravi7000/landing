import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import styles from './App.module.scss'
import { router } from './routes'
import 'react-toastify/dist/ReactToastify.css'

const PageLoader = () => (
  <div className={styles.pageLoader}>
    <div className={styles.loaderText}>Loading...</div>
  </div>
)

function App(): JSX.Element {
  return (
    <>
      <Suspense fallback={<PageLoader />}>
        <RouterProvider router={router} />
      </Suspense>

      <ToastContainer
        closeOnClick
        draggable
        pauseOnFocusLoss
        pauseOnHover
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        position="top-right"
        rtl={false}
      />
    </>
  )
}

export default App
