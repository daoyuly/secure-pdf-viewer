import React from 'react';
import { useEffect, useRef } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { fetchEncryptedPDF, getDecryptionKey } from '../utils/fetchEncryptedPDF';
import Watermark from './Watermark';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export default function PdfViewer() {
  const containerRef = useRef(null);

  useEffect(() => {
    const render = async () => {
      const encrypted = await fetchEncryptedPDF('/encrypted.pdf');
      const key = await getDecryptionKey();
      const decrypted = await WebAssembly.instantiateStreaming(fetch('/src/wasm/aes_decrypt.wasm'))
        .then(obj => obj.instance.exports.decrypt(encrypted, key));

      const pdf = await pdfjsLib.getDocument({ data: decrypted }).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      containerRef.current!.appendChild(canvas);

      await page.render({ canvasContext: context!, viewport }).promise;
    };

    render();
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      <div ref={containerRef} />
      <Watermark text="用户ID: user123 | 时间: 2025-08-04" />
    </div>
  );
}
