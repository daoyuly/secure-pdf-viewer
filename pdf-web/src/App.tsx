import React from 'react';
import PdfViewer from './components/PdfViewer';
import UploadEncryptedPDF from './components/UploadEncryptedPDF';

function App() {
  return (
    <div>
      <UploadEncryptedPDF />
      <hr />
      <PdfViewer />
    </div>
  );
}

export default App;
