import { useState } from 'react';
import { useCounter } from '@/hooks/useCounter';
import { motion } from 'framer-motion';

export default function Home() {
  const visitorCount = useCounter();
  const [showCommunityInfo, setShowCommunityInfo] = useState(false);
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-200 via-purple-300 to-purple-900">
      {/* Main content container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        {/* Floating card with content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-10 flex flex-col items-center text-center"
        >
          {/* Counter text */}
          <h1 className="text-[clamp(1.2rem,4vw,1.8rem)] font-bold text-gray-800 mb-6 tracking-tight">
            🎉 恭喜你成为第 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-purple-600">
              {visitorCount.toLocaleString()}
            </span> 个看到此金句的人！
          </h1>
          
          {/* Main quote */}
          <div className="my-8 px-4">
            <blockquote className="text-[clamp(1.8rem,8vw,3rem)] font-light italic leading-tight text-gray-800 mb-4">
              "每一个不曾起舞的日子，都是对生命的辜负。"
            </blockquote>
          </div>
          
          {/* Description text */}
          <p className="text-gray-700 mb-8 text-lg sm:text-xl max-w-md">
            邀请你加入 So·Mate 创造力社群，和同频的人一起创造生活！
          </p>
          
          {/* CTA Button */}
           <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.98 }}
             onClick={() => setShowCommunityInfo(true)}
             className="bg-gradient-to-r from-amber-400 to-purple-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform transition-all duration-300 text-lg flex items-center gap-2"
           >
             立即加入 <i className="fa-solid fa-arrow-right"></i>
           </motion.button>
           
           {/* 社群信息弹窗 */}
           {showCommunityInfo && (
             <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm animate-fadeIn">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.3 }}
                 className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 max-w-xs w-full mx-4"
               >
                 <div className="text-center">
                   <h3 className="text-xl font-bold text-gray-800 mb-4">加入So·Mate创造力社群</h3>

                    <p className="text-gray-700 mb-2">搜索微信号联系我们</p>
                   <p className="text-lg font-medium text-purple-600 mb-6">yuqingloveworld</p>
                   <button 
                     onClick={() => setShowCommunityInfo(false)}
                     className="bg-gradient-to-r from-amber-400 to-purple-500 text-white font-bold py-2 px-6 rounded-full shadow hover:shadow-lg transition-all"
                   >
                     关闭
                   </button>
                 </div>
               </motion.div>
             </div>
           )}
        </motion.div>
      </main>
      
      {/* Footer */}
      <footer className="py-6 text-center text-white/80">
        <div className="text-xl font-bold mb-1 tracking-wide">So·Mate</div>
        <div className="text-sm">Made with imagination ✦</div>
      </footer>
    </div>
  );
}