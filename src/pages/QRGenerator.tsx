import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, RefreshCw, Type, Link as LinkIcon, Mail, Phone, Palette, Layout } from 'lucide-react';
import { motion } from 'framer-motion';

const QRGenerator = () => {
  const [value, setValue] = useState('https://example.com');
  const [fgColor, setFgColor] = useState('#4f46e5');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const [includeImage, setIncludeImage] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQRCode = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = 'qrcode.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="pt-28 pb-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Create Your QR Code</h1>
        <p className="text-gray-600">Customize everything from colors to content</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-8"
        >
          {/* Content Input */}
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <LinkIcon size={16} /> QR Code Content
            </label>
            <input 
              type="text" 
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter URL or text..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setValue('https://')} className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-medium text-gray-600 transition-colors">URL</button>
              <button onClick={() => setValue('mailto:info@example.com')} className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-medium text-gray-600 transition-colors">Email</button>
              <button onClick={() => setValue('tel:+1234567890')} className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-medium text-gray-600 transition-colors">Phone</button>
            </div>
          </div>

          {/* Color Customization */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Palette size={16} /> Foreground
              </label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-12 h-12 rounded-lg cursor-pointer border-none"
                />
                <span className="text-sm font-mono text-gray-500 uppercase">{fgColor}</span>
              </div>
            </div>
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Palette size={16} /> Background
              </label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-12 h-12 rounded-lg cursor-pointer border-none"
                />
                <span className="text-sm font-mono text-gray-500 uppercase">{bgColor}</span>
              </div>
            </div>
          </div>

          {/* Size & Options */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Layout size={16} /> Size ({size}px)
              </label>
            </div>
            <input 
              type="range" 
              min="128" 
              max="512" 
              step="8"
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-xl">
             <input 
              type="checkbox" 
              id="includeImage"
              checked={includeImage}
              onChange={(e) => setIncludeImage(e.target.checked)}
              className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
            />
            <label htmlFor="includeImage" className="text-sm font-medium text-indigo-900 cursor-pointer">
              Add logo in the middle (Demo)
            </label>
          </div>
        </motion.div>

        {/* Preview */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center"
        >
          <div className="sticky top-28 w-full">
            <div 
              className="bg-white p-12 rounded-3xl border border-gray-100 shadow-2xl flex flex-col items-center justify-center mb-8 min-h-[450px]"
              ref={qrRef}
            >
              <div className="p-4 bg-white rounded-2xl shadow-inner border border-gray-50">
                <QRCodeCanvas
                  value={value}
                  size={size}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  level="H"
                  imageSettings={includeImage ? {
                    src: "https://github.com/shadcn.png",
                    x: undefined,
                    y: undefined,
                    height: 48,
                    width: 48,
                    excavate: true,
                  } : undefined}
                />
              </div>
              <p className="mt-8 text-gray-400 text-sm font-medium">Scan with your camera app</p>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={downloadQRCode}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                <Download size={20} /> Download PNG
              </button>
              <button 
                onClick={() => {
                  setValue('https://example.com');
                  setFgColor('#4f46e5');
                  setBgColor('#ffffff');
                }}
                className="bg-white text-gray-700 border border-gray-200 p-4 rounded-2xl hover:bg-gray-50 transition-all"
                title="Reset"
              >
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QRGenerator;
