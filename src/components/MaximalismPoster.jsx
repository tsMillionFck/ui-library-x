const MaximalismPoster = () => (
  <div className="relative w-96 h-[500px] bg-yellow-300 overflow-hidden border-8 border-blue-600 shadow-xl">
    <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply opacity-80"></div>
    <div className="absolute top-20 -right-20 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply opacity-80 text-9xl leading-[0] flex items-center justify-center font-black text-transparent [-webkit-text-stroke:2px_black] rotate-12">
      MAX
    </div>

    <div className="absolute bottom-10 left-10 text-8xl font-black text-red-600 leading-none z-10 mix-blend-hard-light transform -rotate-3">
      MORE
      <br />
      IS
      <br />
      MORE
    </div>

    <img
      src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Z0d2V4aW8wZGd4eXJ5aW8wZGd4eXJ5aW8wZGd4eXJ5aW8wZGd4eXJ5/xT9IgzoKnwFNmISR8I/giphy.gif"
      className="absolute bottom-0 right-0 w-40 h-40 object-cover mix-blend-overlay opacity-50"
    />

    <div className="absolute inset-0 border-[20px] border-dashed border-black opacity-10 pointer-events-none"></div>
  </div>
);

export default MaximalismPoster;
