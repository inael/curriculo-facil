'use client'
import { useState, useRef, useCallback } from 'react'

export default function FotoClient() {
  const [imgSrc, setImgSrc] = useState<string | null>(null)
  const [brilho, setBrilho] = useState(100)
  const [contraste, setContraste] = useState(100)
  const [formato, setFormato] = useState<'3x4' | 'circular'>('3x4')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImgSrc(reader.result as string)
    reader.readAsDataURL(file)
  }

  const renderCanvas = useCallback(() => {
    if (!canvasRef.current || !imgRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = formato === '3x4' ? 300 : 300
    const h = formato === '3x4' ? 400 : 300
    canvas.width = w
    canvas.height = h
    ctx.filter = `brightness(${brilho}%) contrast(${contraste}%)`
    if (formato === 'circular') {
      ctx.beginPath()
      ctx.arc(150, 150, 150, 0, Math.PI * 2)
      ctx.clip()
    }
    const img = imgRef.current
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
    const sw = w / scale, sh = h / scale
    const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
  }, [brilho, contraste, formato])

  const download = () => {
    if (!canvasRef.current) return
    const link = document.createElement('a')
    link.download = `foto-curriculo-${formato}.png`
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <input type="file" accept="image/*" onChange={handleFile} className="mb-4 text-sm" />
        {imgSrc && (
          <>
            <img ref={el => { imgRef.current = el; if (el) { el.onload = renderCanvas } }} src={imgSrc} className="hidden" alt="" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <button onClick={() => { setFormato('3x4'); setTimeout(renderCanvas, 50) }} className={`px-4 py-2 rounded-lg text-sm ${formato === '3x4' ? 'bg-primary-600 text-white' : 'bg-gray-100'}`}>3x4</button>
                  <button onClick={() => { setFormato('circular'); setTimeout(renderCanvas, 50) }} className={`px-4 py-2 rounded-lg text-sm ${formato === 'circular' ? 'bg-primary-600 text-white' : 'bg-gray-100'}`}>Circular</button>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Brilho: {brilho}%</label>
                  <input type="range" min="50" max="150" value={brilho} onChange={e => { setBrilho(Number(e.target.value)); setTimeout(renderCanvas, 50) }} className="w-full" />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Contraste: {contraste}%</label>
                  <input type="range" min="50" max="150" value={contraste} onChange={e => { setContraste(Number(e.target.value)); setTimeout(renderCanvas, 50) }} className="w-full" />
                </div>
                <button onClick={download} className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">Baixar Foto</button>
              </div>
              <div className="flex justify-center">
                <canvas ref={canvasRef} className="border rounded-lg shadow-sm max-w-full" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
