import jsPDF from 'jspdf';
import { toCanvas } from 'html-to-image';

async function waitForImages(container: HTMLElement) {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    })
  );
}

export async function exportCVToPDF(elementRef: HTMLElement | null, fileName: string = 'CV.pdf') {
  if (!elementRef) {
    console.error('Element not found for PDF export');
    return;
  }

  try {
    await waitForImages(elementRef);
    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: false,
      precision: 12,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8; // 8mm margins
    const availableWidth = pageWidth - margin * 2;
    const availableHeight = pageHeight - margin * 2;
    const targetDpi = 300;
    const availableWidthInches = availableWidth / 25.4;
    const targetCanvasWidth = availableWidthInches * targetDpi;
    const devicePixelRatio = window.devicePixelRatio || 1;
    const pixelRatio = Math.min(
      5,
      Math.max(3, devicePixelRatio, targetCanvasWidth / elementRef.scrollWidth)
    );

    // Convert HTML to canvas with improved quality
    const canvas = await toCanvas(elementRef, {
      pixelRatio,
      cacheBust: false,
      backgroundColor: '#ffffff',
      width: elementRef.scrollWidth,
      height: elementRef.scrollHeight,
    });

    const imageWidth = canvas.width;
    const imageHeight = canvas.height;
    const fitScale = Math.min(
      availableWidth / imageWidth,
      availableHeight / imageHeight
    );

    const renderWidth = imageWidth * fitScale;
    const renderHeight = imageHeight * fitScale;
    const x = (pageWidth - renderWidth) / 2;
    const y = (pageHeight - renderHeight) / 2;

    pdf.addImage(canvas, 'PNG', x, y, renderWidth, renderHeight);
    const profileImage = elementRef.querySelector('img');
    if (profileImage?.src) {
      try {
        const containerRect = elementRef.getBoundingClientRect();
        const imageRect = profileImage.getBoundingClientRect();
        const canvasScaleX = canvas.width / elementRef.scrollWidth;
        const canvasScaleY = canvas.height / elementRef.scrollHeight;
        const imageXOnCanvas = (imageRect.left - containerRect.left) * canvasScaleX;
        const imageYOnCanvas = (imageRect.top - containerRect.top) * canvasScaleY;
        const imageWidthOnCanvas = imageRect.width * canvasScaleX;
        const imageHeightOnCanvas = imageRect.height * canvasScaleY;
        const pdfImageX = x + imageXOnCanvas * fitScale;
        const pdfImageY = y + imageYOnCanvas * fitScale;
        const pdfImageWidth = imageWidthOnCanvas * fitScale;
        const pdfImageHeight = imageHeightOnCanvas * fitScale;
        const imageFormat = profileImage.src.startsWith('data:image/png') ? 'PNG' : 'JPEG';
        pdf.addImage(
          profileImage.src,
          imageFormat,
          pdfImageX,
          pdfImageY,
          pdfImageWidth,
          pdfImageHeight
        );
      } catch (imageError) {
        console.warn('Could not overlay profile image directly in PDF:', imageError);
      }
    }

    // Save the PDF
    pdf.save(fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Błąd podczas generowania PDF. Spróbuj ponownie.');
  }
}
