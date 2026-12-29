import Contact from '../components/Contact/Contact'

export default function ContactPage() {
  return (
    // <div className="relative overflow-hidden bg-[#fdfaf5] px-6 py-24 lg:py-32">
    //   <div className="pointer-events-none absolute inset-0">
    //     <div className="absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-[#ebe0cf]/40" />
    //     <div className="absolute right-[-120px] bottom-10 h-72 w-72 rounded-full bg-[#eee8df]/70" />
    //   </div>
    //   <div className="relative z-10 max-w-7xl mx-auto">
    //     <div className="text-center">
    //       <h1 className="text-4xl font-bold text-gray-900">Alkossunk együtt valami különlegeset!</h1>
    //       <p className="mt-4 text-lg text-gray-600">
    //         Van egy elképzelésed? Beszéljük át, hogyan varázsolhatunk belőle egy igazán egyedi dekorfalat!
    //       </p>
    //     </div>
    //   </div>
    //   <Contact />
    // </div>

    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]">
        <Contact />
    </div>
  );
}

