const AuroraWidget = () => (
  <div className="relative w-80 h-96 rounded-3xl overflow-hidden shadow-2xl bg-white/10 border border-white/20 backdrop-blur-xl flex flex-col justify-between p-8 text-white">
    <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-purple-500/50 via-pink-500/30 to-blue-500/40 opacity-80"></div>
    <div>
      <div className="text-6xl font-thin tracking-tighter">24°</div>
      <div className="text-lg opacity-80 font-medium ml-1">San Francisco</div>
    </div>
    <div>
      <div className="flex justify-between border-b border-white/20 pb-2 mb-2">
        <span>Tue</span> <span>22° / 14°</span>
      </div>
      <div className="flex justify-between border-b border-white/20 pb-2 mb-2">
        <span>Wed</span> <span>26° / 18°</span>
      </div>
      <div className="flex justify-between">
        <span>Thu</span> <span>21° / 12°</span>
      </div>
    </div>
  </div>
);

export default AuroraWidget;
