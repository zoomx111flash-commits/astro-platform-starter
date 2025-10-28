import { useState, useRef, useEffect } from 'react';

export default function LogoDesigner() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [text, setText] = useState('شعاري');
    const [fontSize, setFontSize] = useState(48);
    const [textColor, setTextColor] = useState('#000000');
    const [bgColor, setBgColor] = useState('#ffffff');
    const [shape, setShape] = useState<'none' | 'circle' | 'square' | 'rounded'>('none');
    const [shapeColor, setShapeColor] = useState('#3b82f6');

    useEffect(() => {
        drawLogo();
    }, [text, fontSize, textColor, bgColor, shape, shapeColor]);

    const drawLogo = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        if (shape !== 'none') {
            ctx.fillStyle = shapeColor;
            const size = Math.min(canvas.width, canvas.height) * 0.7;

            switch (shape) {
                case 'circle':
                    ctx.beginPath();
                    ctx.arc(centerX, centerY, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    break;
                case 'square':
                    ctx.fillRect(centerX - size / 2, centerY - size / 2, size, size);
                    break;
                case 'rounded':
                    const radius = 20;
                    const x = centerX - size / 2;
                    const y = centerY - size / 2;
                    ctx.beginPath();
                    ctx.moveTo(x + radius, y);
                    ctx.lineTo(x + size - radius, y);
                    ctx.quadraticCurveTo(x + size, y, x + size, y + radius);
                    ctx.lineTo(x + size, y + size - radius);
                    ctx.quadraticCurveTo(x + size, y + size, x + size - radius, y + size);
                    ctx.lineTo(x + radius, y + size);
                    ctx.quadraticCurveTo(x, y + size, x, y + size - radius);
                    ctx.lineTo(x, y + radius);
                    ctx.quadraticCurveTo(x, y, x + radius, y);
                    ctx.fill();
                    break;
            }
        }

        ctx.fillStyle = textColor;
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, centerX, centerY);
    };

    const downloadLogo = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const link = document.createElement('a');
        link.download = 'logo.png';
        link.href = canvas.toDataURL();
        link.click();
    };

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium mb-2">النص / Text</label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="أدخل النص"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">حجم الخط / Font Size: {fontSize}px</label>
                    <input
                        type="range"
                        min="20"
                        max="100"
                        value={fontSize}
                        onChange={(e) => setFontSize(Number(e.target.value))}
                        className="w-full"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">لون النص / Text Color</label>
                    <input
                        type="color"
                        value={textColor}
                        onChange={(e) => setTextColor(e.target.value)}
                        className="w-full h-12 rounded-lg cursor-pointer"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">لون الخلفية / Background Color</label>
                    <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="w-full h-12 rounded-lg cursor-pointer"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">الشكل / Shape</label>
                    <select
                        value={shape}
                        onChange={(e) => setShape(e.target.value as any)}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="none">بدون / None</option>
                        <option value="circle">دائرة / Circle</option>
                        <option value="square">مربع / Square</option>
                        <option value="rounded">مربع مستدير / Rounded Square</option>
                    </select>
                </div>

                {shape !== 'none' && (
                    <div>
                        <label className="block text-sm font-medium mb-2">لون الشكل / Shape Color</label>
                        <input
                            type="color"
                            value={shapeColor}
                            onChange={(e) => setShapeColor(e.target.value)}
                            className="w-full h-12 rounded-lg cursor-pointer"
                        />
                    </div>
                )}

                <button
                    onClick={downloadLogo}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                    تحميل الشعار / Download Logo
                </button>
            </div>

            <div className="flex items-center justify-center">
                <div className="border-4 border-gray-200 rounded-lg p-4 bg-gray-50">
                    <canvas
                        ref={canvasRef}
                        width={500}
                        height={500}
                        className="max-w-full h-auto"
                    />
                </div>
            </div>
        </div>
    );
}
