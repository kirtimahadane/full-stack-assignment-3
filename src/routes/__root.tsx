import { Outlet, createRootRoute, Link } from '@tanstack/react-router'
import "./index"
export const Route = createRootRoute({
  component: () => (
    <>
      <header className='w-xl max-w-xl p-4 bg-indigo-500 text-white border-b-amber-300 border-b-3' >
      
    <nav className='flex justify-between'>
          <div >
            <p>KM </p>
          </div>
          <div >
        <Link to="/" className='m-1'>Home</Link>
        <Link to="/composition" className='m-1'>Composition</Link>
          </div>
        
        </nav>
      
        
      </header>
      <Outlet />
      <footer className='w-xl max-w-xl p-4 bg-indigo-500 text-white border-t-amber-300 border-t-3 text-center'>
        <p className='text-sm'>&copy; 2026 KM</p>
      </footer>
    </>
  ),
})