
import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  Star, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Leaf, 
  Zap, 
  Droplets, 
  Sparkles,
  Phone,
  ArrowRight
} from 'lucide-react';
import { FEATURES, REVIEWS, FAQS, PRODUCT_PRICE, CURRENCY } from './constants';
import BeardConsultant from './components/BeardConsultant';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const FeatureIcon = ({ name }: { name: string }) => {
    switch (name) {
      case 'Leaf': return <Leaf size={32} className="text-gold" />;
      case 'Zap': return <Zap size={32} className="text-gold" />;
      case 'Droplets': return <Droplets size={32} className="text-gold" />;
      case 'Sparkles': return <Sparkles size={32} className="text-gold" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white">
      {/* Navbar */}
      <nav className="fixed w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xl">L</span>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">لحيتي</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-sm font-bold hover:text-gold transition-colors">المميزات</button>
              <button onClick={() => scrollToSection('product')} className="text-sm font-bold hover:text-gold transition-colors">المنتج</button>
              <button onClick={() => scrollToSection('reviews')} className="text-sm font-bold hover:text-gold transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('faq')} className="text-sm font-bold hover:text-gold transition-colors">الأسئلة</button>
              <button 
                onClick={() => scrollToSection('order')}
                className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-gray-800 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
              >
                اطلب الآن
                <ShoppingBag size={18} />
              </button>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <button onClick={() => scrollToSection('features')} className="block w-full text-right p-2 text-lg font-bold">المميزات</button>
            <button onClick={() => scrollToSection('product')} className="block w-full text-right p-2 text-lg font-bold">المنتج</button>
            <button onClick={() => scrollToSection('reviews')} className="block w-full text-right p-2 text-lg font-bold">آراء العملاء</button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-right p-2 text-lg font-bold">الأسئلة</button>
            <button onClick={() => scrollToSection('order')} className="w-full bg-black text-white p-4 rounded-xl font-bold">اطلب الآن</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold mb-6 animate-bounce">
                <Star size={14} fill="currentColor" />
                المنتج رقم 1 في المغرب لنمو اللحية
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] text-gray-900">
                لحية كثيفة، قوية <br /> <span className="text-gold">وجذابة</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                وداعاً للفراغات وحكة اللحية. زيت "لحيتي" المطور طبيعياً 100% يمنحك الكثافة التي طالما حلمت بها في أسابيع معدودة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => scrollToSection('order')}
                  className="bg-black text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-800 transition-all shadow-xl hover:shadow-black/20 flex items-center justify-center gap-3 group"
                >
                  اطلب الآن بـ {PRODUCT_PRICE} {CURRENCY}
                  <ShoppingBag className="group-hover:scale-110 transition-transform" />
                </button>
                <div className="flex items-center justify-center gap-4 text-sm font-bold text-gray-500">
                  <div className="flex items-center gap-1">
                    <Truck size={18} />
                    توصيل مجاني
                  </div>
                  <div className="flex items-center gap-1">
                    <ShieldCheck size={18} />
                    الدفع عند الاستلام
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/20 rounded-full blur-[100px] -z-10"></div>
              <img 
                src="https://picsum.photos/seed/beardproduct/800/1000" 
                alt="Lihyati Beard Oil Product" 
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-1 text-gold mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="font-bold text-sm">أكثر من 5,000 عميل سعيد</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-black text-white py-10">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex justify-between items-center min-w-[600px] gap-8">
            <div className="flex items-center gap-3">
              <Truck className="text-gold" />
              <span className="font-bold">توصيل سريع لكل المدن</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-gold" />
              <span className="font-bold">ضمان استرجاع الأموال</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="text-gold" />
              <span className="font-bold">دعم فني 24/7</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-gold" />
              <span className="font-bold">اطلب عبر الهاتف</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">لماذا تختار زيت "لحيتي"؟</h2>
            <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl border border-gray-100 hover:border-gold hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                  <FeatureIcon name={feature.icon} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details / Results */}
      <section id="product" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/b1/400/500" className="rounded-2xl shadow-lg" alt="Beard Growth" />
              <img src="https://picsum.photos/seed/b2/400/500" className="rounded-2xl shadow-lg mt-8" alt="Beard Growth" />
              <img src="https://picsum.photos/seed/b3/400/500" className="rounded-2xl shadow-lg -mt-8" alt="Beard Growth" />
              <img src="https://picsum.photos/seed/b4/400/500" className="rounded-2xl shadow-lg" alt="Beard Growth" />
            </div>
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight">نتائج ملموسة بفضل تركيبة <span className="text-gold">حصرية</span></h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">01</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">تجهيز المسام</h4>
                    <p className="text-gray-600">في الأسبوع الأول، يعمل الزيت على تنظيف المسام وتجهيزها لاستقبال التغذية اللازمة لنمو الشعر.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">02</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">تنشيط البصيلات</h4>
                    <p className="text-gray-600">زيوت محفزة طبيعية تخترق الجلد لتنشيط بصيلات الشعر الخاملة وملء الفراغات.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">03</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">كثافة وقوة</h4>
                    <p className="text-gray-600">ستلاحظ شعراً أقوى وأكثر كثافة ولمعاناً صحياً، مع اختفاء تام للحكة والقشرة.</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => scrollToSection('order')}
                className="mt-10 bg-black text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                جربه الآن واكتشف الفرق
                <ArrowRight className="rotate-180" size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">ماذا يقول عملاؤنا؟</h2>
            <div className="flex items-center justify-center gap-1 text-gold mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <p className="text-gray-500 font-bold">تقييم 4.9/5 بناءً على 1,200+ مراجعة</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-gray-50 p-8 rounded-3xl relative">
                <div className="flex items-center gap-1 text-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{review.comment}"</p>
                <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                  <span className="font-bold">{review.name}</span>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section id="order" className="py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-[150px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-black mb-8 leading-tight">احصل على لحيتك <span className="text-gold">المثالية</span> اليوم!</h2>
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 mb-8">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <p className="text-gray-400 mb-1">السعر الحالي</p>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-black text-gold">{PRODUCT_PRICE} {CURRENCY}</span>
                      <span className="text-xl line-through text-gray-500">350 {CURRENCY}</span>
                    </div>
                  </div>
                  <div className="bg-red-600 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    عرض لفترة محدودة
                  </div>
                </div>
                <ul className="space-y-4 text-sm font-bold">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="text-gold" size={20} />
                    توصيل مجاني لكل أنحاء المغرب
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="text-gold" size={20} />
                    الدفع عند الاستلام (خلص حتى توصلك)
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="text-gold" size={20} />
                    ضمان الرضا 100%
                  </li>
                </ul>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                  <Phone className="text-gold" />
                </div>
                <div>
                  <p className="text-gray-400">تحتاج مساعدة؟ اتصل بنا</p>
                  <p className="font-bold">+212 6XX XX XX XX</p>
                </div>
              </div>
            </div>

            <div className="bg-white text-gray-900 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl">
              <h3 className="text-2xl font-black mb-8 text-center">أدخل معلوماتك للطلب</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('تم استلام طلبك بنجاح! سنتصل بك للتأكيد.'); }}>
                <div>
                  <label className="block text-sm font-bold mb-2">الاسم الكامل</label>
                  <input 
                    type="text" 
                    required
                    placeholder="اسمك الكامل هنا" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-black outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">رقم الهاتف</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="رقم هاتفك للتواصل" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-black outline-none transition-colors text-left"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">المدينة</label>
                  <input 
                    type="text" 
                    required
                    placeholder="مدينتك" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-black outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">العنوان</label>
                  <textarea 
                    rows={2}
                    required
                    placeholder="عنوانك بالتفصيل" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 focus:border-black outline-none transition-colors"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-black text-white py-5 rounded-2xl font-black text-xl hover:bg-gray-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
                >
                  تأكيد الطلب الآن
                </button>
                <p className="text-center text-xs text-gray-400 mt-4">
                  بالنقر على الزر، أنت توافق على شروط الخدمة وسياسة الخصوصية
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">الأسئلة المتكررة</h2>
            <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer select-none">
                  <h3 className="text-lg font-bold">{faq.question}</h3>
                  <ChevronDown className="group-open:rotate-180 transition-transform text-gold" />
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-black">L</span>
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">لحيتي</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm font-bold text-gray-500">
            <button onClick={() => scrollToSection('features')} className="hover:text-black transition-colors">المميزات</button>
            <button onClick={() => scrollToSection('product')} className="hover:text-black transition-colors">المنتج</button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-black transition-colors">الآراء</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-black transition-colors">الأسئلة</button>
          </div>
          <div className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} جميع الحقوق محفوظة لعلامة "لحيتي" التجارية.
          </div>
        </div>
      </footer>

      {/* AI Consultant */}
      <BeardConsultant />
    </div>
  );
};

export default App;
