import React, { useState } from 'react';
import { Download, Image, FileText } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const ExportControls = () => {
    const [exporting, setExporting] = useState(false);

    const handleExportImage = async () => {
        setExporting(true);
        const node = document.getElementById('mind-map-content');
        if (node) {
            try {
                const dataUrl = await toPng(node, { backgroundColor: '#0B0B15' });
                const link = document.createElement('a');
                link.download = 'mind-nebula-map.png';
                link.href = dataUrl;
                link.click();
            } catch (err) {
                console.error('Export failed', err);
            }
        }
        setExporting(false);
    };

    const handleExportPDF = async () => {
        setExporting(true);
        const node = document.getElementById('mind-map-content');
        if (node) {
            try {
                const dataUrl = await toPng(node, { backgroundColor: '#0B0B15' });
                const pdf = new jsPDF({ orientation: 'landscape' });
                const imgProps = pdf.getImageProperties(dataUrl);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save('mind-nebula-map.pdf');
            } catch (err) {
                console.error('Export PDF failed', err);
            }
        }
        setExporting(false);
    };

    return (
        <div className="absolute bottom-8 right-8 flex gap-4 z-50">
            <button
                onClick={handleExportImage}
                disabled={exporting}
                className="flex items-center gap-2 px-4 py-2 bg-glass-surface backdrop-blur-md border border-glass-border rounded-lg hover:bg-neon-cyan/20 transition-colors text-white"
            >
                <Image size={18} />
                <span>PNG</span>
            </button>
            <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="flex items-center gap-2 px-4 py-2 bg-glass-surface backdrop-blur-md border border-glass-border rounded-lg hover:bg-neon-purple/20 transition-colors text-white"
            >
                <FileText size={18} />
                <span>PDF</span>
            </button>
        </div>
    );
};

export default ExportControls;
