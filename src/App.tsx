
import InvoicePreview from './components/preview/InvoicePreview'
import { sampleInvoice } from './model/sample'

function App() {


  return (
  <div className="min-h-screen bg-gray-100 p-6">
      <InvoicePreview invoice={sampleInvoice} />
    </div>
  )
}

export default App
