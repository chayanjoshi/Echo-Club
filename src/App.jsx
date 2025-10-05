
import './App.css'
import { Dashboard } from './components/Dashboard'
import Logo from "./assets/logo.jpeg";

function App() {
  

  return (
    <>
    <img src={Logo} className="w-full" alt='logo'/>
      <Dashboard/>
      <section className='p-5'>

      <section className='section'>
        <table className="custom-table">
        <thead className="my-2">
          <tr className='border-1 border-solid border-white'>
            <th  colSpan="2" className="table-heading">
              Contact Us
            </th>
          </tr>
        </thead>
        <tbody>

          <tr className='border-1 border-solid border-white'>
            <th>Faculty Contact Details</th>
            <td className="border-1 border-solid border-gray-600 !text-left">
              <p>+91 9829040908 - Prachi Pathani</p>
            </td>
          </tr>

          <tr className='border-1 border-solid border-white'>
            <th>Student Contact Details</th>
            <td className="border-1 border-solid border-gray-600 !text-left">
              <p>+91 6264437228 - Darshna, +91 9462338744 - Lakshita Sharma</p>
            </td>
          </tr>
          
        </tbody>
      </table>
      </section>
      </section>
    </>
  )
}

export default App
