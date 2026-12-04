
import { useState } from 'react'
import InvoicePreview from './components/preview/InvoicePreview'
import { sampleInvoice } from './model/sample'
import type { Invoice } from './model/types'
import Editor from './components/editor/Editor';

function App() {

  const [invoice,setInvoice] = useState<Invoice>(sampleInvoice);


  return (
  <div className="min-h-screen bg-gray-100 p-6">
      <InvoicePreview invoice={invoice} />
      <Editor/>
    </div>
  )
}

export default App
