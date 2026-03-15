import React, { useState, useEffect, useRef } from 'react';
import { AdPlayer } from './components/AdPlayer'; // ตรวจสอบ path ให้ตรงกับโฟลเดอร์ของคุณ

type DeviceMode = 'KIOSK' | 'MOBILE_USER';
type AppStep = 'SELECTION' | 'WATCHING' | 'PAYMENT' | 'SUCCESS';
type PackageType = 'AD' | 'PAY';
type SelectedPackage = { duration?: number; price?: number; reward: number; videoUrl?: string; type: PackageType } | null;

export default function App() {
  const [mode, setMode] = useState<DeviceMode>('KIOSK');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  
  const [currentStep, setCurrentStep] = useState<AppStep>('SELECTION');
  const [selectedPackage, setSelectedPackage] = useState<SelectedPackage>(null);
  
  // สร้าง Ref สำหรับส่งเข้าไปให้ AdPlayer ใช้งาน
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.href);
      if (window.innerWidth < 768) {
        setMode('MOBILE_USER');
      }
    }
  }, []);

  // ปลดล็อกหน้าจอเมื่อไม่ได้อยู่ในโหมดดูวิดีโอ
  useEffect(() => {
    if (mode === 'MOBILE_USER' && currentStep !== 'WATCHING') {
      document.body.style.overflow = 'unset';
    }
  }, [currentStep, mode]);

  // ฟังก์ชันเลือกดูโฆษณา
  const handleSelectAdPackage = (duration: number, reward: number, url: string): void => {
    setSelectedPackage({ type: 'AD', duration, reward, videoUrl: url });
    setCurrentStep('WATCHING');
  };

  // ฟังก์ชันเลือกจ่ายเงิน
  const handleSelectPayPackage = (price: number, reward: number): void => {
    setSelectedPackage({ type: 'PAY', price, reward });
    setCurrentStep('PAYMENT');
  };

  // ฟังก์ชันเมื่อวิดีโอเล่นจบ หรือ จ่ายเงินสำเร็จ
  const handleSuccess = (): void => {
    setCurrentStep('SUCCESS');
  };

  // ------------------------------------------------------------------
  // 1. UI สำหรับหน้าจอของตู้ (Desktop/Tablet Kiosk)
  // ------------------------------------------------------------------
  if (mode === 'KIOSK') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-white relative">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Smart Tissue Dispenser
        </h1>
        <div className="bg-slate-800 border border-slate-700 p-10 rounded-3xl shadow-2xl flex flex-col items-center text-white w-full max-w-md">
           <p className="text-2xl font-bold mb-8">สแกนเพื่อรับทิชชู่ฟรี!</p>
          <button 
            onClick={() => setMode('MOBILE_USER')} 
            className="w-full bg-blue-600 px-6 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg"
          >
            จำลองหน้าจอมือถือ
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // 2. UI สำหรับผู้ใช้งานบนมือถือ (Mobile View)
  // ------------------------------------------------------------------
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans relative">
      
      {/* 🟢 STEP 1: หน้าเลือกแพ็กเกจ (มี 15วิ, 30วิ, และสแกนจ่าย) */}
      {currentStep === 'SELECTION' && (
        <section className="flex flex-col items-center justify-center w-full px-6 py-8 animate-in fade-in duration-500 min-h-screen">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-white mb-2">รับทิชชู่ของคุณ!</h1>
            <p className="text-slate-400">เลือกดูโฆษณาฟรี หรือ จ่ายเงินเพื่อความรวดเร็ว</p>
          </div>

          <div className="w-full max-w-sm space-y-4">
            {/* กลุ่ม: ดูโฆษณาฟรี */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-500 uppercase ml-1">ดูโฆษณาฟรี</div>
              <button
                onClick={() => handleSelectAdPackage(15, 2, 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4')}
                className="w-full rounded-2xl bg-slate-800 border border-slate-700 p-5 flex flex-col items-center justify-center hover:border-blue-500 active:scale-95 transition-all"
              >
                <span className="text-blue-400 font-bold mb-1">ดูโฆษณา 15 วินาที</span>
                <span className="text-white font-extrabold text-2xl">รับ 2 แผ่น</span>
              </button>

              <button
                onClick={() => handleSelectAdPackage(30, 5, 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4')}
                className="w-full relative rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-900 border border-indigo-500/50 p-5 flex flex-col items-center justify-center active:scale-95 transition-all shadow-lg"
              >
                <div className="absolute top-0 right-0 bg-purple-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">คุ้มที่สุด</div>
                <span className="text-purple-200 font-bold mb-1">ดูโฆษณา 30 วินาที</span>
                <span className="text-white font-extrabold text-2xl">รับ 5 แผ่น</span>
              </button>
            </div>

            <div className="flex items-center py-4">
              <div className="flex-grow border-t border-slate-700"></div>
              <span className="px-3 text-slate-500 text-sm font-medium">หรือ</span>
              <div className="flex-grow border-t border-slate-700"></div>
            </div>

            {/* กลุ่ม: จ่ายเงินซื้อ */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-500 uppercase ml-1">จ่ายเงินซื้อ (รวดเร็ว)</div>
              <button
                onClick={() => handleSelectPayPackage(5, 10)}
                className="w-full rounded-2xl bg-emerald-900/40 border border-emerald-500/50 p-5 flex flex-col items-center justify-center active:scale-95 transition-all"
              >
                <span className="text-emerald-400 font-bold mb-1">สแกนจ่าย 5 บาท</span>
                <span className="text-white font-extrabold text-2xl">รับ 10 แผ่น ทันที!</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 🟢 STEP 2A: หน้าต่างดูวิดีโอ (เรียกใช้คอมโพเนนต์ AdPlayer ของคุณ) */}
      {currentStep === 'WATCHING' && selectedPackage?.type === 'AD' && (
        <AdPlayer 
          videoRef={videoRef}
          url={selectedPackage.videoUrl}
          adDuration={selectedPackage.duration || 15}
          canSkip={false}
          onEnded={handleSuccess}
        />
      )}

      {/* 🟢 STEP 2B: หน้าสแกนจ่ายเงิน */}
      {currentStep === 'PAYMENT' && selectedPackage?.type === 'PAY' && (
        <section className="flex flex-col items-center justify-center w-full px-4 py-6 animate-in slide-in-from-right-8 min-h-screen">
          <div className="bg-white text-slate-900 p-6 rounded-3xl w-full max-w-sm flex flex-col items-center text-center shadow-2xl relative">
            <button 
              onClick={() => setCurrentStep('SELECTION')}
              className="absolute top-4 left-4 text-slate-400 p-2"
            >
              ย้อนกลับ
            </button>
            
            <p className="text-slate-500 font-medium text-sm mb-1 mt-8">ยอดชำระเงิน</p>
            <p className="text-4xl font-extrabold text-blue-600 mb-4">฿{selectedPackage.price}.00</p>

            <div className="w-48 h-48 bg-slate-100 border-2 border-slate-200 rounded-xl flex items-center justify-center mb-6">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PROMPTPAY_PAY_${selectedPackage.price}`} 
                alt="QR Code" 
              />
            </div>

            <button 
              onClick={handleSuccess}
              className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl active:scale-95 transition-all"
            >
              [จำลอง] โอนเงินสำเร็จแล้ว
            </button>
          </div>
        </section>
      )}

      {/* 🟢 STEP 3: หน้าจอความสำเร็จ */}
      {currentStep === 'SUCCESS' && (
        <section className="flex flex-col items-center justify-center w-full px-6 text-center animate-in zoom-in duration-500 min-h-screen">
          <h2 className="text-3xl font-bold text-white mb-2">สำเร็จ!</h2>
          <div className="bg-slate-800/80 px-8 py-6 rounded-2xl border border-slate-700 mb-8 mt-6">
            <p className="text-lg text-slate-300 mb-1">กำลังจ่ายทิชชู่</p>
            <p className="font-extrabold text-emerald-400 text-4xl">{selectedPackage?.reward} <span className="text-2xl">แผ่น</span></p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-slate-800 text-white rounded-full"
          >
            เริ่มรอบใหม่
          </button>
        </section>
      )}

    </main>
  );
}
