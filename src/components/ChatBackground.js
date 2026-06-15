import { MessageSquare, Heart, Coffee, Star, Smile, Music, Camera, Globe, Sun, Moon, Zap, Feather, Phone, Video, Send, Paperclip, Image as ImageIcon, Headphones, Gift, Shield } from 'lucide-react';

const icons = [MessageSquare, Heart, Coffee, Star, Smile, Music, Camera, Globe, Sun, Moon, Zap, Feather, Phone, Video, Send, Paperclip, ImageIcon, Headphones, Gift, Shield];

const ChatBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04]">
      <div className="w-full h-full grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-6 p-4 items-center justify-items-center">
        {Array.from({ length: 400 }).map((_, i) => {
          const Icon = icons[i % icons.length];
          // Predictable pseudo-randomness based on index to prevent flickering
          const rotate = (i * 47) % 360;
          const scale = 0.8 + ((i * 13) % 40) / 100; // between 0.8 and 1.2
          const offsetX = ((i * 29) % 30) - 15;
          const offsetY = ((i * 31) % 30) - 15;
          
          return (
            <div key={i} style={{ transform: `translate(${offsetX}px, ${offsetY}px) rotate(${rotate}deg) scale(${scale})` }}>
              <Icon size={24} className="text-white" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ChatBackground;