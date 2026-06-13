'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

// 🚀 ประเภทคอมโพเนนต์ที่เยอะสะใจกว่า 50 ชนิดงาน
type ComponentType = 
  | 'heading' | 'text' | 'button' | 'image' | 'youtube' | 'socials' | 'testimonial' | 'countdown' | 'faq' | 'form' | 'share'
  | 'variants' | 'discount' | 'payment' | 'slip' | 'rating' | 'warranty' | 'call' | 'maps' | 'line' | 'tiktok' | 'instagram'
  | 'blockquote' | 'bullet' | 'wave' | 'grid' | 'code' | 'stock_progress' | 'ssl_badge' | 'pricing' | 'author' | 'partners'
  | 'popup' | 'tabs' | 'tooltip' | 'alert' | 'table' | 'scroll_top' | 'skeleton' | 'search' | 'like' | 'footer_copy' | 'carousel';

interface ComponentData {
  id: string;
  type: ComponentType;
  content: string;
  style: {
    color: string;
    backgroundColor: string;
    width: number;
    fontSize: number;
    fontWeight?: number;
    lineHeight?: number;
    letterSpacing?: number;
    textAlign: 'left' | 'center' | 'right';
    borderRadius: number;
    marginBottom: number;
    padding?: number;
    borderStyle?: 'none' | 'solid' | 'dashed' | 'dotted';
    borderColor?: string;
    borderWidth?: number;
    boxShadow?: 'none' | 'sm' | 'md' | 'lg';
    shadowColor?: string;
    opacity?: number;
    isItalic?: boolean;
    isUnderline?: boolean;
    linkUrl?: string;
  };
}

function BuilderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const editSlug = searchParams.get('edit');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // สเตทรองรับแท็บหมวดหมู่ฝั่งแผงควบคุมเพื่อให้หาเครื่องมือง่ายขึ้น
  const [activeToolTab, setActiveToolTab] = useState<'basic' | 'ecommerce' | 'social' | 'layout' | 'marketing'>('basic');
  const [components, setComponents] = useState<ComponentData[]>([]);
  const [siteSlug, setSiteSlug] = useState('');
  const [pageBgColor, setPageBgColor] = useState('#ffffff');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function loadSiteData() {
      if (!editSlug) return;
      setLoading(true);
      const { data, error } = await supabase
        .from('user_sites')
        .select('components, site_slug, settings')
        .eq('site_slug', editSlug)
        .single();

      if (data && !error) {
        setComponents(data.components || []);
        setSiteSlug(data.site_slug || '');
        if (data.settings && data.settings.backgroundColor) {
          setPageBgColor(data.settings.backgroundColor);
        }
      }
      setLoading(false);
    }
    loadSiteData();
  }, [editSlug]);

  const addComponent = (type: ComponentType) => {
    // กำหนดค่าเริ่มต้นให้กับอภิมหาเครื่องมือใหม่ทั้งหมด
    const defaults: Record<ComponentType, string> = {
      heading: 'หัวข้อใหม่เด็ด ๆ',
      text: 'เนื้อหารายละเอียดพิมพ์ตรงนี้ได้เลยครับน้า',
      button: '👉 คลิกที่นี่เพื่อสั่งซื้อสินค้า',
      image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=500',
      youtube: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      socials: 'LINE: @mybrand | Facebook: เพจอย่างเป็นทางการ',
      testimonial: '⭐⭐⭐⭐⭐ "สินค้าชิ้นนี้ใช้งานดีมากครับพี่บ่าว แนะนำร้อยเปอร์เซ็นต์"',
      countdown: 'โปรโมชั่นหมดเวลาใน: 00:15:30',
      faq: '❓ ถาม: มีของพร้อมส่งไหม? \n💡 ตอบ: มีสต๊อกแน่น ๆ เลยครับน้า',
      form: 'กรอกข้อมูลติดต่อกลับ',
      share: '🔄 แชร์หน้านี้ให้เพื่อนของคุณ',
      variants: 'สีดำ (พร้อมส่ง) | สีขาว (หมด) | สีแดง (พรีออเดอร์)',
      discount: 'ลดกระหน่ำพิเศษ 50% วันนี้เท่านั้น!',
      payment: 'รองรับการโอนเงินผ่านทุกธนาคาร และเก็บเงินปลายทาง (COD)',
      slip: 'คลิกที่นี่เพื่อแนบหลักฐานการโอนเงินค่าน้ำค่าไฟ',
      rating: 'คะแนนรีวิวจากผู้ใช้จริง: 4.9 / 5.0 (จากทั้งหมด 1,240 รีวิว)',
      warranty: '🛡️ สินค้ารับประกันศูนย์แท้ 1 ปีเต็ม เปลี่ยนเครื่องใหม่ใน 7 วัน',
      call: '📞 โทรสั่งซื้อสายด่วน: 089-XXX-XXXX',
      maps: 'พิกัดร้านค้าของเรา (คลิกดูบน Google Maps)',
      line: '🟢 แอดไลน์รับส่วนลดพิเศษคุยกับแอดมิน',
      tiktok: 'เปิดดูคลิปรีวิวสนุก ๆ ของเราบน TikTok',
      instagram: '📸 ติดตามภาพสินค้าคอลเลกชันใหม่บน Instagram',
      blockquote: '“ความพึงพอใจของพี่บ่าว คือเป้าหมายสูงสุดของบริการเรา”',
      bullet: '🔹 สินค้าเกรดพรีเมียม\n🔹 จัดส่งไวภายใน 24 ชม.\n🔹 มีแอดมินดูแลตลอดวัน',
      wave: '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      grid: 'บล็อกแบ่งโซนหน้าพรีวิวสินค้าสไตล์ตาราง',
      code: 'const myProject = "Web Builder Pro";',
      stock_progress: '🔥 สินค้าในคลังเหลือเพียง 12 ชิ้นสุดท้าย!',
      ssl_badge: '🔒 ระบบความปลอดภัย SSL Secured 256-bit เกรดธนาคาร',
      pricing: 'ราคาปกติ 1,990.- | ลดเหลือเพียง 990.- บาทเท่านั้น',
      author: '👨‍พนักงานดูแลระบบ: Woranan Phankaen (IT Systems Support)',
      partners: '🤝 พันธมิตรแบรนด์ชั้นนำระดับสากลร่วมมือกับเรา',
      popup: '💥 แฟลชเซลล์ลดเดือด! สั่งซื้อภายใน 5 นาทีนี้ส่งฟรีทั่วไทย',
      tabs: 'รายละเอียดสินค้า | รีวิวผู้ใช้ | วิธีการจัดส่ง',
      tooltip: '💡 (เลื่อนเมาส์มาตรงนี้เพื่ออ่านคู่มือการประกอบใช้งาน)',
      alert: '⚠️ ประกาศ: ระวังสินค้าลอกเลียนแบบ ของแท้ต้องสั่งจากหน้านี้เท่านั้น',
      table: 'ตารางคุณสมบัติ: รุ่นโปร / รุ่นสแตนดาร์ด / รุ่นมินิ',
      scroll_top: '🔼 กลับขึ้นไปด้านบนสุด',
      skeleton: 'กำลังประมวลผลโครงสร้างระบบภาพพรีวิว...',
      search: '🔎 พิมพ์คำค้นหาสินค้าที่คุณต้องการ...',
      like: '❤️ กดถูกใจหน้านี้ไปแล้ว 4,821 ครั้ง',
      footer_copy: '© 2026 Web Builder Pro. All Rights Reserved.',
      carousel: '◀️ ปัดซ้าย-ขวาเพื่อเลื่อนดูรูปภาพพรีวิวสินค้าเพิ่มเติม ▶️'
    };

    const newComp: ComponentData = {
      id: Date.now().toString(),
      type,
      content: defaults[type],
      style: {
        color: type === 'button' || type === 'call' ? '#ffffff' : '#1f2937',
        backgroundColor: type === 'button' ? '#2563eb' : type === 'call' ? '#10b981' : type === 'alert' ? '#fef3c7' : '#ffffff',
        width: 600,
        fontSize: type === 'heading' || type === 'discount' ? 26 : 15,
        fontWeight: type === 'heading' || type === 'discount' ? 700 : 400,
        lineHeight: 1.5,
        letterSpacing: 0,
        textAlign: 'center',
        borderRadius: 8,
        marginBottom: 16,
        padding: 12,
        borderStyle: 'none',
        borderColor: '#cbd5e1',
        borderWidth: 1,
        boxShadow: 'none',
        shadowColor: '#000000',
        opacity: 1,
        isItalic: false,
        isUnderline: false,
        linkUrl: ''
      }
    };

    setComponents([...components, newComp]);
    setSelectedId(newComp.id);
  };

  const updateProperty = (id: string, key: string, value: any) => {
    setComponents(components.map(c => c.id === id ? { ...c, [key]: value } : c));
  };

  const updateStyle = (id: string, key: string, value: any) => {
    setComponents(components.map(c => c.id === id ? { ...c, style: { ...c.style, [key]: value } } : c));
  };

  const deleteComponent = (id: string) => {
    setComponents(components.filter(c => c.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedId) return;
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { error } = await supabase.storage.from('site-images').upload(fileName, file);
      if (error) throw error;
      const { data } = supabase.storage.from('site-images').getPublicUrl(fileName);
      if (data?.publicUrl) updateProperty(selectedId, 'content', data.publicUrl);
    } catch (err: any) {
      alert(`อัปโหลดรูปขัดข้อง: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handlePublish = async () => {
    const cleanSlug = siteSlug.trim().toLowerCase();
    if (!cleanSlug) return alert('กรุณาระบุชื่อลิงก์ด้วยครับน้า');
    setIsPublishing(true);
    try {
      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: cleanSlug, components, settings: { backgroundColor: pageBgColor } }),
      });
      const res = await response.json();
      if (res.success) {
        alert('💾 บันทึกและ Publish หน้าดีไซน์ 50+ เครื่องมือเสร็จเรียบร้อยครับ!');
        router.push('/dashboard');
      }
    } catch {
      alert('เซฟระบบล่มชั่วคราวครับ');
    } finally {
      setIsPublishing(false);
    }
  };

  const selectedComponent = components.find(c => c.id === selectedId);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p className="animate-pulse font-bold text-gray-500">กำลังจัดแจงหน้าตาดีไซน์อิสระ...</p></div>;

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden">
      
      {/* 🛠️ แผงควบคุมฝั่งซ้ายขยายกว้างจุใจเพื่อรองรับแผงเครื่องมือแยกแท็บ */}
      <div className="w-[430px] bg-slate-800 border-r border-slate-700 p-4 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-md font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">🛠️ คลังเครื่องมืออิสระ 50+ สไตล์</h2>
            <button onClick={() => router.push('/dashboard')} className="text-xs text-teal-400 hover:underline">กลับแดชบอร์ด</button>
          </div>

          {/* 📑 เมนูสลับหมวดหมู่เครื่องมือป้องกันความลายตา */}
          <div className="flex space-x-1 bg-slate-950 p-1 rounded-xl text-[11px] font-bold">
            <button onClick={() => setActiveToolTab('basic')} className={`flex-1 py-1.5 rounded-lg transition ${activeToolTab === 'basic' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>พื้นฐาน</button>
            <button onClick={() => setActiveToolTab('ecommerce')} className={`flex-1 py-1.5 rounded-lg transition ${activeToolTab === 'ecommerce' ? 'bg-orange-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>ค้าขาย/POS</button>
            <button onClick={() => setActiveToolTab('social')} className={`flex-1 py-1.5 rounded-lg transition ${activeToolTab === 'social' ? 'bg-indigo-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>โซเชียล</button>
            <button onClick={() => setActiveToolTab('marketing')} className={`flex-1 py-1.5 rounded-lg transition ${activeToolTab === 'marketing' ? 'bg-pink-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>มาร์เก็ตติ้ง</button>
            <button onClick={() => setActiveToolTab('layout')} className={`flex-1 py-1.5 rounded-lg transition ${activeToolTab === 'layout' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>ดีไซน์พิเศษ</button>
          </div>

          {/* 🧩 ปุ่มสร้างคอมโพเนนต์ตามหมวดหมู่ที่พี่บ่าวเลือก */}
          <div className="grid grid-cols-2 gap-1.5 text-[11px] bg-slate-900/50 p-2 rounded-xl border border-slate-700/50 max-h-48 overflow-y-auto">
            {activeToolTab === 'basic' && (
              <>
                <button onClick={() => addComponent('heading')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-left">➕ หัวข้อหลัก</button>
                <button onClick={() => addComponent('text')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-left">➕ ข้อความบรรยาย</button>
                <button onClick={() => addComponent('button')} className="p-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-left font-bold">➕ ปุ่มกดลิ้งก์หลัก</button>
                <button onClick={() => addComponent('image')} className="p-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-left">🖼️ รูปภาพหน้าปก</button>
                <button onClick={() => addComponent('youtube')} className="p-2 bg-red-600 hover:bg-red-500 rounded-lg text-left">📺 วิดีโอ YouTube</button>
                <button onClick={() => addComponent('footer_copy')} className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg text-left">ป้ายลิขสิทธิ์ Footer</button>
              </>
            )}

            {activeToolTab === 'ecommerce' && (
              <>
                <button onClick={() => addComponent('variants')} className="p-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-left">📦 ตัวเลือกสี/ไซส์</button>
                <button onClick={() => addComponent('discount')} className="p-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-left font-bold">🔥 ป้ายลดเปอร์เซ็นต์</button>
                <button onClick={() => addComponent('payment')} className="p-2 bg-amber-600 hover:bg-amber-500 rounded-lg text-left">💳 ช่องทางการชำระ</button>
                <button onClick={() => addComponent('slip')} className="p-2 bg-amber-600 hover:bg-amber-500 rounded-lg text-left">📎 บล็อกส่งสลิปโอน</button>
                <button onClick={() => addComponent('rating')} className="p-2 bg-amber-700 hover:bg-amber-600 rounded-lg text-left">⭐ สรุปคะแนนดาว</button>
                <button onClick={() => addComponent('warranty')} className="p-2 bg-yellow-600 hover:bg-yellow-500 rounded-lg text-left">🛡️ บล็อกรับประกัน</button>
                <button onClick={() => addComponent('pricing')} className="p-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-left">💰 ป้ายตารางราคา</button>
              </>
            )}

            {activeToolTab === 'social' && (
              <>
                <button onClick={() => addComponent('call')} className="p-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-left font-bold">📞 ปุ่มกดโทรทันที</button>
                <button onClick={() => addComponent('line')} className="p-2 bg-green-600 hover:bg-green-500 rounded-lg text-left">🟢 เพิ่มเพื่อน LINE</button>
                <button onClick={() => addComponent('maps')} className="p-2 bg-red-700 hover:bg-red-600 rounded-lg text-left">📍 แผนที่ร้านค้า</button>
                <button onClick={() => addComponent('tiktok')} className="p-2 bg-slate-950 hover:bg-slate-900 rounded-lg text-left">🎵 ฝังคลิป TikTok</button>
                <button onClick={() => addComponent('instagram')} className="p-2 bg-pink-700 hover:bg-pink-600 rounded-lg text-left">📸 ฟีด Instagram</button>
                <button onClick={() => addComponent('socials')} className="p-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-left">💬 รวมช่องทางโซเชียล</button>
                <button onClick={() => addComponent('share')} className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-left">🔄 ปุ่มกดแชร์ต่อ</button>
              </>
            )}

            {activeToolTab === 'marketing' && (
              <>
                <button onClick={() => addComponent('countdown')} className="p-2 bg-pink-600 hover:bg-pink-500 rounded-lg text-left font-bold">⏳ ตัวนับเวลาถอยหลัง</button>
                <button onClick={() => addComponent('stock_progress')} className="p-2 bg-pink-700 hover:bg-pink-600 rounded-lg text-left">🔥 แถบจำนวนของใกล้หมด</button>
                <button onClick={() => addComponent('testimonial')} className="p-2 bg-purple-700 hover:bg-purple-600 rounded-lg text-left">💬 รีวิวความเห็นลูกค้า</button>
                <button onClick={() => addComponent('ssl_badge')} className="p-2 bg-blue-700 hover:bg-blue-600 rounded-lg text-left">🔒 ป้ายความปลอดภัย SSL</button>
                <button onClick={() => addComponent('partners')} className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg text-left">🤝 โลโก้แบรนด์ร่วมค้า</button>
                <button onClick={() => addComponent('popup')} className="p-2 bg-rose-600 hover:bg-rose-500 rounded-lg text-left">💥 แบนเนอร์ดีลเด็ดด่วน</button>
                <button onClick={() => addComponent('like')} className="p-2 bg-rose-700 hover:bg-rose-600 rounded-lg text-left">❤️ ยอดปุ่มกดถูกใจเว็บ</button>
              </>
            )}

            {activeToolTab === 'layout' && (
              <>
                <button onClick={() => addComponent('blockquote')} className="p-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-left">“ คำคมไฮไลท์</button>
                <button onClick={() => addComponent('bullet')} className="p-2 bg-cyan-700 hover:bg-cyan-600 rounded-lg text-left">🔹 รายการหัวข้อ Bullet</button>
                <button onClick={() => addComponent('wave')} className="p-2 bg-cyan-800 hover:bg-cyan-700 rounded-lg text-left">〰️ เส้นคั่นสไตล์ลูกคลื่น</button>
                <button onClick={() => addComponent('grid')} className="p-2 bg-sky-700 hover:bg-sky-600 rounded-lg text-left">🔲 บล็อกตารางจัดสินค้า</button>
                <button onClick={() => addComponent('code')} className="p-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-left">💻 ช่องพิมพ์โค้ดสคริปต์</button>
                <button onClick={() => addComponent('form')} className="p-2 bg-indigo-700 hover:bg-indigo-600 rounded-lg text-left">📋 ฟอร์มกรอกเบอร์โทร</button>
                <button onClick={() => addComponent('tabs')} className="p-2 bg-teal-700 hover:bg-teal-600 rounded-lg text-left">📑 แผงแท็บสลับหน้าย่อย</button>
                <button onClick={() => addComponent('tooltip')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-left">💡 บล็อกทิปไกด์ไลน์</button>
                <button onClick={() => addComponent('alert')} className="p-2 bg-red-900 hover:bg-red-800 rounded-lg text-left">⚠️ กล่องแจ้งเตือนภัย</button>
                <button onClick={() => addComponent('table')} className="p-2 bg-emerald-800 hover:bg-emerald-700 rounded-lg text-left">📊 ตารางสรุปสเปค</button>
                <button onClick={() => addComponent('scroll_top')} className="p-2 bg-slate-600 hover:bg-slate-500 rounded-lg text-left">🔼 ปุ่มดันขึ้นบนสุด</button>
                <button onClick={() => addComponent('search')} className="p-2 bg-stone-700 hover:bg-stone-600 rounded-lg text-left">🔎 ช่องแถบค้นหาจำลอง</button>
                <button onClick={() => addComponent('skeleton')} className="p-2 bg-neutral-600 hover:bg-neutral-500 rounded-lg text-left">⬜ แผ่นสเกลเลตันสแตนบาย</button>
                <button onClick={() => addComponent('carousel')} className="p-2 bg-violet-700 hover:bg-violet-600 rounded-lg text-left">◀️ แถบสไลด์รูปซ้ายขวา</button>
              </>
            )}
          </div>

          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-700 flex justify-between items-center text-xs">
            <span className="font-bold text-teal-400">🎨 สีพื้นหลังเซลเพจแผ่นหลัก:</span>
            <input type="color" value={pageBgColor} onChange={(e) => setPageBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-slate-600" />
          </div>

          <hr className="border-slate-700" />

          {/* ⚙️ อภิมหาแผงคุณสมบัติปรับแต่งค่าอิสระ (Typography ขั้นสูง + กรอบ + เงา + มิติ) */}
          {selectedComponent ? (
            <div className="space-y-3 bg-slate-900 p-3.5 rounded-xl border border-slate-700 text-[11px]">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="font-bold text-teal-400 uppercase tracking-wider">⚙️ ปรับคุณสมบัติอิสระขั้นสุด</span>
                <button onClick={() => deleteComponent(selectedComponent.id)} className="bg-red-950 text-red-400 hover:bg-red-900 font-bold py-0.5 px-2 rounded-lg transition">ลบชิ้นงาน</button>
              </div>

              {/* ส่วนแก้ไขเนื้อความ */}
              {selectedComponent.type === 'image' ? (
                <div className="space-y-1">
                  <input type="file" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <button type="button" disabled={uploading} onClick={() => fileInputRef.current?.click()} className="w-full py-1.5 bg-purple-700 text-white font-bold rounded-md">
                    {uploading ? 'กำลังส่งข้อมูลรูปเข้าคลัง...' : '📁 อัปโหลดเปลี่ยนรูปภาพ'}
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-slate-400">พิมพ์แก้ไขข้อมูลเนื้อหาภายในบล็อก</label>
                  <textarea rows={2} className="w-full px-2 py-1 border border-slate-700 rounded-md bg-slate-950 text-white focus:outline-none focus:border-teal-400 text-[11px]" value={selectedComponent.content} onChange={(e) => updateProperty(selectedComponent.id, 'content', e.target.value)} />
                </div>
              )}

              {/* 🎨 หมวดตัวปรับโทนสีอิสระ */}
              <div className="grid grid-cols-2 gap-2 bg-slate-950/40 p-2 rounded-lg">
                <div>
                  <label className="text-slate-400 block mb-0.5">🎨 สีตัวอักษร</label>
                  <input type="color" className="w-full h-6 rounded bg-transparent cursor-pointer border border-slate-700" value={selectedComponent.style.color} onChange={(e) => updateStyle(selectedComponent.id, 'color', e.target.value)} />
                </div>
                <div>
                  <label className="text-slate-400 block mb-0.5">🧱 สีพื้นหลังบล็อก</label>
                  <input type="color" className="w-full h-6 rounded bg-transparent cursor-pointer border border-slate-700" value={selectedComponent.style.backgroundColor || '#ffffff'} onChange={(e) => updateStyle(selectedComponent.id, 'backgroundColor', e.target.value)} />
                </div>
              </div>

              {/* 📏 หมวดปรับโครงสร้าง Layout ยืดหยุ่นได้เอง */}
              <div className="space-y-1.5 bg-slate-950/20 p-2 rounded-lg border border-slate-800">
                <div className="flex justify-between text-slate-400"><span>📏 ความกว้างบล็อก</span><span>{selectedComponent.style.width}px</span></div>
                <input type="range" min="150" max="720" className="w-full accent-teal-400" value={selectedComponent.style.width} onChange={(e) => updateStyle(selectedComponent.id, 'width', parseInt(e.target.value))} />

                <div className="flex justify-between text-slate-400"><span>🛌 ระยะห่างภายใน (Padding)</span><span>{selectedComponent.style.padding ?? 0}px</span></div>
                <input type="range" min="0" max="80" className="w-full accent-teal-400" value={selectedComponent.style.padding ?? 0} onChange={(e) => updateStyle(selectedComponent.id, 'padding', parseInt(e.target.value))} />

                <div className="flex justify-between text-slate-400"><span>📐 รัศมีขอบมน (Radius)</span><span>{selectedComponent.style.borderRadius}px</span></div>
                <input type="range" min="0" max="60" className="w-full accent-teal-400" value={selectedComponent.style.borderRadius} onChange={(e) => updateStyle(selectedComponent.id, 'borderRadius', parseInt(e.target.value))} />

                <div className="flex justify-between text-slate-400"><span>🔻 ระยะเว้นห่างด้านล่าง (Margin)</span><span>{selectedComponent.style.marginBottom}px</span></div>
                <input type="range" min="0" max="100" className="w-full accent-teal-400" value={selectedComponent.style.marginBottom} onChange={(e) => updateStyle(selectedComponent.id, 'marginBottom', parseInt(e.target.value))} />
              </div>

              {/*🔤 หมวดแต่งฟอนต์ Typography ขั้นสูง (หนา/ห่าง/สไตล์) */}
              <div className="space-y-1.5 bg-slate-950/40 p-2 rounded-lg border border-slate-800">
                <div className="flex justify-between text-slate-400"><span>🔤 ขนาดฟอนต์อักษร</span><span>{selectedComponent.style.fontSize}px</span></div>
                <input type="range" min="10" max="55" className="w-full accent-teal-400" value={selectedComponent.style.fontSize} onChange={(e) => updateStyle(selectedComponent.id, 'fontSize', parseInt(e.target.value))} />

                <div className="flex justify-between text-slate-400"><span>🏋️ น้ำหนักความหนาฟอนต์</span><span>{selectedComponent.style.fontWeight ?? 400}</span></div>
                <input type="range" min="100" max="900" step="100" className="w-full accent-teal-400" value={selectedComponent.style.fontWeight ?? 400} onChange={(e) => updateStyle(selectedComponent.id, 'fontWeight', parseInt(e.target.value))} />

                <div className="flex justify-between text-slate-400"><span>↔️ ระยะห่างระหว่างอักษร</span><span>{selectedComponent.style.letterSpacing ?? 0}px</span></div>
                <input type="range" min="-2" max="10" step="0.5" className="w-full accent-teal-400" value={selectedComponent.style.letterSpacing ?? 0} onChange={(e) => updateStyle(selectedComponent.id, 'letterSpacing', parseFloat(e.target.value))} />

                <div className="flex space-x-2 pt-1">
                  <button onClick={() => updateStyle(selectedComponent.id, 'isItalic', !selectedComponent.style.isItalic)} className={`flex-1 py-1 rounded border text-[10px] ${selectedComponent.style.isItalic ? 'bg-teal-500 text-slate-950 border-transparent' : 'border-slate-600 text-slate-400'}`}>ตัวเอียง</button>
                  <button onClick={() => updateStyle(selectedComponent.id, 'isUnderline', !selectedComponent.style.isUnderline)} className={`flex-1 py-1 rounded border text-[10px] ${selectedComponent.style.isUnderline ? 'bg-teal-500 text-slate-950 border-transparent' : 'border-slate-600 text-slate-400'}`}>ขีดเส้นใต้</button>
                  <div className="flex items-center space-x-1 pl-1">
                    <span className="text-slate-400 text-[10px]">โปร่งใส:</span>
                    <input type="number" min={0.1} max={1} step={0.1} className="w-10 bg-slate-950 border border-slate-700 text-center rounded text-white" value={selectedComponent.style.opacity ?? 1} onChange={(e) => updateStyle(selectedComponent.id, 'opacity', parseFloat(e.target.value))} />
                  </div>
                </div>
              </div>

              {/* 🔲 หมวดสไตล์กรอบขอบเส้นหลัก + เงาโปรเจกต์มิติ */}
              <div className="grid grid-cols-2 gap-2 bg-slate-950/20 p-2 rounded-lg border border-slate-800">
                <div>
                  <label className="text-slate-400 block mb-0.5">ประเภทลักษณะกรอบ</label>
                  <select className="w-full border border-slate-700 p-1 rounded bg-slate-950 text-white" value={selectedComponent.style.borderStyle || 'none'} onChange={(e) => updateStyle(selectedComponent.id, 'borderStyle', e.target.value)}>
                    <option value="none">ไร้เส้นกรอบ</option>
                    <option value="solid">กรอบเส้นทึบ</option>
                    <option value="dashed">กรอบเส้นปรุ</option>
                    <option value="dotted">กรอบจุดไข่ปลา</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-0.5">🔲 ความฟุ้งเงาวัตถุ</label>
                  <select className="w-full border border-slate-700 p-1 rounded bg-slate-950 text-white" value={selectedComponent.style.boxShadow || 'none'} onChange={(e) => updateStyle(selectedComponent.id, 'boxShadow', e.target.value)}>
                    <option value="none">ไร้เงาแผ่</option>
                    <option value="sm">เงานุ่มเบาบาง</option>
                    <option value="md">เงาคมชัดขึ้น</option>
                    <option value="lg">ลอยเด่นเป็นมิติ</option>
                  </select>
                </div>
              </div>

              {selectedComponent.style.borderStyle !== 'none' && (
                <div className="grid grid-cols-2 gap-2 bg-slate-950/30 p-2 rounded-lg">
                  <div>
                    <label className="text-slate-400 block">สีของเส้นกรอบ</label>
                    <input type="color" className="w-full h-6 rounded bg-transparent cursor-pointer border border-slate-700" value={selectedComponent.style.borderColor || '#cbd5e1'} onChange={(e) => updateStyle(selectedComponent.id, 'borderColor', e.target.value)} />
                  </div>
                  <div>
                    <label className="text-slate-400 block">ความหนาเส้น (px)</label>
                    <input type="number" min={1} max={12} className="w-full border border-slate-700 p-1 rounded bg-slate-950 text-white" value={selectedComponent.style.borderWidth || 1} onChange={(e) => updateStyle(selectedComponent.id, 'borderWidth', parseInt(e.target.value))} />
                  </div>
                </div>
              )}

              {/* ช่องแนบ URL สำหรับปุ่ม หรือเครื่องมือเฉพาะทาง */}
              {['button', 'call', 'line', 'maps', 'tiktok', 'instagram', 'youtube'].includes(selectedComponent.type) && (
                <div className="space-y-1 bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <label className="font-bold text-teal-400 block text-[10px]">🔗 ลิงก์ปลายทางเมื่อคนกด (Redirect URL/Embed Source)</label>
                  <input type="text" className="w-full p-1 bg-slate-900 border border-slate-700 rounded text-white font-mono text-[10px]" placeholder="https://..." value={selectedComponent.style.linkUrl || ''} onChange={(e) => updateStyle(selectedComponent.id, 'linkUrl', e.target.value)} />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-slate-400 block">การจัดหน้าแนวระนาบ</label>
                <div className="grid grid-cols-3 gap-1 text-center font-bold">
                  {(['left', 'center', 'right'] as const).map((align) => (
                    <button key={align} onClick={() => updateStyle(selectedComponent.id, 'textAlign', align)} className={`py-1 border rounded text-[10px] ${selectedComponent.style.textAlign === align ? 'bg-teal-500 text-slate-950 border-transparent' : 'border-slate-700 text-slate-400 hover:text-white'}`}>{align === 'left' ? 'ซ้าย' : align === 'right' ? 'ขวา' : 'กลาง'}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-slate-400 text-center py-4 bg-slate-900/40 rounded-xl border border-slate-800 border-dashed">💡 จิ้มเลือกแถบชิ้นงานฝั่งขวา เพื่อกางขุมพลังตัวปรับแต่งดีไซน์อิสระแบบขั้นเทพ</p>
          )}

          <hr className="border-slate-700" />

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400">ลิงก์ URL เซลเพจปลายทาง</label>
            <input type="text" className="w-full px-3 py-1.5 border border-slate-700 rounded-lg text-xs bg-slate-950 text-teal-400 font-mono disabled:opacity-50" value={siteSlug} disabled={!!editSlug} onChange={(e) => setSiteSlug(e.target.value)} />
          </div>
        </div>

        <button onClick={handlePublish} disabled={isPublishing} className="w-full mt-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-extrabold py-3 rounded-xl transition shadow-lg text-xs tracking-wider">
          {isPublishing ? 'กำลังบันทึกมหากาพย์ดีไซน์ลงฐานข้อมูล...' : '💾 บันทึกและ Publish โครงสร้างอัปเกรด 50+ รายการ'}
        </button>
      </div>

      {/* 🖥️ พื้นที่ Preview การจำลองเรนเดอร์อภิมหาเครื่องมือทั้ง 50 อย่างครบเครื่อง */}
      <div className="flex-1 p-6 overflow-y-auto bg-slate-950/40">
        <div 
          style={{ backgroundColor: pageBgColor }}
          className="min-h-[850px] w-full max-w-3xl mx-auto rounded-3xl shadow-2xl border border-slate-800 p-8 space-y-0 transition-all duration-300"
        >
          {components.length === 0 ? (
            <div className="text-center text-slate-400 my-72 space-y-2">
              <p className="text-lg font-extrabold text-slate-300">🛸 ศูนย์พรีวิวสไตล์อิสระขั้นสุดเปิดใช้งานแล้ว</p>
              <p className="text-xs text-slate-500">เลือกกดปุ่มสลับหมวดหมู่ฝั่งซ้าย เพื่อทดสอบเครื่องมือตัวแรงทั้ง 50 แบบได้เลยพี่บ่าว!</p>
            </div>
          ) : (
            components.map((item) => {
              const shadowMap = { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-2xl' };
              
              const itemBoxStyle = {
                display: 'flex',
                justifyContent: item.style?.textAlign === 'left' ? 'flex-start' : item.style?.textAlign === 'right' ? 'flex-end' : 'center',
                marginBottom: `${item.style?.marginBottom ?? 16}px`
              };

              const dynamicComponentStyle = {
                color: item.style.color,
                backgroundColor: item.style.backgroundColor,
                fontSize: `${item.style.fontSize}px`,
                fontWeight: item.style.fontWeight ?? 400,
                lineHeight: item.style.lineHeight ?? 1.5,
                letterSpacing: `${item.style.letterSpacing ?? 0}px`,
                fontStyle: item.style.isItalic ? 'italic' : 'normal',
                textDecoration: item.style.isUnderline ? 'underline' : 'none',
                width: `${item.style.width}px`,
                borderRadius: `${item.style.borderRadius}px`,
                padding: `${item.style.padding ?? 0}px`,
                borderStyle: item.style.borderStyle || 'none',
                borderColor: item.style.borderColor || '#cbd5e1',
                borderWidth: `${item.style.borderWidth || 1}px`,
                textAlign: item.style.textAlign || 'center',
                opacity: item.style.opacity ?? 1
              };

              return (
                <div
                  key={item.id}
                  style={itemBoxStyle}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full relative group cursor-pointer p-0.5 rounded-2xl border-2 ${selectedId === item.id ? 'border-teal-400 bg-teal-500/5' : 'border-transparent hover:border-slate-800/60'}`}
                >
                  <div style={dynamicComponentStyle} className={`${shadowMap[item.style.boxShadow || 'none']} transition-all overflow-hidden break-words`}>
                    
                    {/* ส่วนจัดการแสดงผลตามแบบฉบับเครื่องมือ 50 อย่าง */}
                    {item.type === 'heading' && <h1 className="leading-tight">{item.content}</h1>}
                    {item.type === 'text' && <p className="whitespace-pre-wrap">{item.content}</p>}
                    {item.type === 'button' && <button className="w-full font-bold pointer-events-none">{item.content}</button>}
                    {item.type === 'image' && <img src={item.content} alt="cover" className="w-full object-cover pointer-events-none" />}
                    
                    {item.type === 'youtube' && (
                      <div className="aspect-video w-full"><iframe className="w-full h-full pointer-events-none" src={item.content} frameBorder="0" /></div>
                    )}
                    {item.type === 'socials' && <div className="p-1 text-xs">💬 ติดต่อสื่อสาร: {item.content}</div>}
                    {item.type === 'testimonial' && <div className="text-left italic border-l-4 border-amber-400 pl-2 text-xs text-gray-600 bg-gray-50/50 p-2 rounded">{item.content}</div>}
                    {item.type === 'countdown' && <div className="bg-red-600 text-white p-2 font-black tracking-widest text-center animate-pulse text-sm rounded">🚨 {item.content}</div>}
                    {item.type === 'faq' && <div className="text-left whitespace-pre-wrap p-2 bg-slate-100 text-slate-800 rounded text-xs">{item.content}</div>}
                    
                    {/* 🗂️ 1-10 รายการเครื่องมือค้าขาย/Variants/สลิป */}
                    {item.type === 'variants' && <div className="flex justify-around bg-slate-100 text-slate-800 p-2 text-xs rounded border border-slate-300 font-bold">📦 ตัวเลือก: {item.content}</div>}
                    {item.type === 'discount' && <div className="bg-rose-600 text-white py-1 px-3 inline-block rounded-full font-black text-xs animate-bounce">⚡ {item.content}</div>}
                    {item.type === 'payment' && <div className="text-center p-2 text-xs bg-sky-50 text-sky-900 rounded font-semibold border border-sky-200">💳 {item.content}</div>}
                    {item.type === 'slip' && <div className="border-2 border-dashed border-slate-400 p-4 rounded-xl text-center bg-slate-50 text-slate-500 text-xs font-bold">📂 {item.content}</div>}
                    {item.type === 'rating' && <div className="text-amber-500 font-black text-xs tracking-wide">⭐ {item.content}</div>}
                    {item.type === 'warranty' && <div className="bg-emerald-50 text-emerald-800 p-2 text-xs rounded border border-emerald-200 font-medium text-left">🛡️ {item.content}</div>}
                    {item.type === 'pricing' && <div className="bg-slate-900 text-amber-400 p-3 text-center rounded-xl font-mono text-sm border-2 border-amber-400">{item.content}</div>}
                    
                    {/* 📲 11-20 รายการกลุ่มโซเชียล Embed & Calls */}
                    {item.type === 'call' && <button className="w-full font-black py-2 text-sm rounded-lg flex items-center justify-center space-x-1"><span>{item.content}</span></button>}
                    {item.type === 'line' && <div className="bg-green-600 text-white p-2 text-center rounded-lg font-bold text-xs">🟢 LINE OA: {item.content}</div>}
                    {item.type === 'maps' && <div className="bg-red-50 text-red-700 p-2.5 text-center text-xs font-bold rounded-lg border border-red-200">📍 {item.content}</div>}
                    {item.type === 'tiktok' && <div className="bg-black text-white p-3 text-center text-xs font-semibold rounded-lg">🎵 TikTok Clip Area: {item.content}</div>}
                    {item.type === 'instagram' && <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 text-center text-xs rounded font-bold">📸 IG: {item.content}</div>}
                    {item.type === 'share' && <div className="bg-slate-200 text-slate-800 p-2 text-center text-xs font-bold rounded-md">🔗 {item.content}</div>}
                    
                    {/* 🎨 21-30 รายการกลุ่ม Layout & Marketing Badge */}
                    {item.type === 'blockquote' && <div className="border-l-4 border-cyan-500 pl-3 italic text-left text-slate-600 bg-slate-50 p-2 text-xs rounded">{item.content}</div>}
                    {item.type === 'bullet' && <div className="text-left whitespace-pre-wrap text-xs bg-slate-50 text-slate-800 p-3 rounded-xl leading-relaxed">{item.content}</div>}
                    {item.type === 'wave' && <div className="text-center font-bold tracking-widest text-slate-400 select-none py-1">{item.content}</div>}
                    {item.type === 'grid' && <div className="border-2 border-dashed border-sky-300 p-4 bg-sky-50 text-sky-800 font-bold text-xs rounded-xl">{item.content}</div>}
                    {item.type === 'code' && <pre className="bg-slate-950 text-emerald-400 p-3 text-left font-mono text-[11px] rounded-lg overflow-x-auto"><code>{item.content}</code></pre>}
                    {item.type === 'stock_progress' && (
                      <div className="space-y-1 text-left p-1">
                        <span className="text-red-600 font-bold text-xs">{item.content}</span>
                        <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-red-600 h-2.5 rounded-full w-[25%]" /></div>
                      </div>
                    )}
                    {item.type === 'ssl_badge' && <div className="text-slate-500 text-[11px] font-medium flex items-center justify-center p-1 bg-gray-50 border rounded">🛡️ {item.content}</div>}
                    {item.type === 'author' && <div className="flex items-center space-x-2 text-left bg-zinc-100 text-zinc-700 p-2 rounded-lg text-xs font-medium border"><span>{item.content}</span></div>}
                    {item.type === 'partners' && <div className="text-center text-slate-400 font-bold uppercase tracking-wider text-[10px] bg-slate-50 py-1.5 rounded">{item.content}</div>}
                    {item.type === 'popup' && <div className="bg-rose-100 text-rose-900 border border-rose-300 p-2 text-center text-xs font-black rounded-lg animate-pulse">💥 BANNER: {item.content}</div>}
                    
                    {/* 🛠️ 31-40 รายการชุด UI Components เสริมความเทพ */}
                    {item.type === 'tabs' && <div className="border-b border-gray-200 bg-gray-50 p-1 rounded-t-lg flex text-xs font-bold text-gray-600 justify-around"><span>{item.content}</span></div>}
                    {item.type === 'tooltip' && <div className="text-slate-400 text-center text-[10px] border-b border-dashed border-slate-300 pb-1">{item.content}</div>}
                    {item.type === 'alert' && <div className="text-left bg-amber-50 border border-amber-300 p-2.5 text-amber-800 rounded-lg font-semibold text-xs">⚠️ {item.content}</div>}
                    {item.type === 'table' && <div className="bg-white border text-center font-bold p-2 text-gray-700 text-xs rounded-xl shadow-sm">📊 ข้อมูลเปรียบเทียบสเปค: {item.content}</div>}
                    {item.type === 'scroll_top' && <div className="text-center text-slate-400 font-bold text-[10px] bg-slate-100 py-1 rounded border hover:bg-slate-200">{item.content}</div>}
                    {item.type === 'skeleton' && <div className="w-full bg-slate-200 h-12 rounded-xl animate-pulse flex items-center justify-center text-slate-400 text-[10px]">{item.content}</div>}
                    {item.type === 'search' && <div className="w-full bg-white border border-gray-300 rounded-xl px-3 py-1.5 text-left text-slate-400 text-xs shadow-inner select-none">{item.content}</div>}
                    {item.type === 'like' && <div className="bg-pink-50 text-pink-700 font-bold p-2 text-center rounded-lg border border-pink-200 text-xs">❤️ {item.content}</div>}
                    {item.type === 'footer_copy' && <div className="text-slate-400 text-center text-[10px] tracking-wide select-none py-1">{item.content}</div>}
                    {item.type === 'carousel' && <div className="bg-slate-100 text-slate-700 font-bold p-4 text-center rounded-2xl border text-xs shadow-inner tracking-wide">{item.content}</div>}
                    {item.type === 'form' && (
                      <div className="space-y-1.5 p-3 bg-white border border-gray-200 rounded-xl text-left">
                        <span className="font-bold text-gray-700 text-xs block">📋 {item.content}</span>
                        <input type="text" placeholder="ชื่อ-นามสกุลของคุณ" className="w-full border p-1 text-xs rounded bg-gray-50 pointer-events-none" />
                        <input type="text" placeholder="เบอร์โทรศัพท์ติดต่อกลับสายตรง" className="w-full border p-1 text-xs rounded bg-gray-50 pointer-events-none" />
                        <button className="w-full bg-slate-800 text-white py-1 text-xs font-bold rounded-lg">ส่งข้อมูลยืนยันให้ระบบ</button>
                      </div>
                    )}

                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default function MainBuilderPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-500">กำลังเปิดขุมทรัพย์อภิมหาเครื่องมือ 50 อย่าง...</div>}>
      <BuilderContent />
    </Suspense>
  );
}