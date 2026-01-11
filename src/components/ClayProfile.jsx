import { useState } from "react";

const ClayProfile = () => {
  const [isMessaging, setIsMessaging] = useState(false);
  const [msgSent, setMsgSent] = useState(false);

  const [isFollowing, setIsFollowing] = useState(false);

  const handleMsgClick = () => {
    setIsMessaging(!isMessaging);
    setMsgSent(false); // Reset on toggle
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleSend = () => {
    setMsgSent(true);
    setTimeout(() => {
      setIsMessaging(false);
      setMsgSent(false);
    }, 1500);
  };

  return (
    <div className="clay-profile">
      <div className="clay-avatar flex items-center justify-center text-5xl transition-transform hover:scale-110 duration-300">
        😎
      </div>
      <h3 className="text-3xl font-black text-slate-700 mb-2 mt-2">
        Clay User
      </h3>
      <p className="text-slate-400 mb-8 font-medium text-lg">
        Product Designer
      </p>

      <div className="flex gap-4 w-full justify-center">
        <button
          onClick={handleFollow}
          className={`clay-btn hover:bg-blue-500 active:scale-95 transition-all ${
            isFollowing ? "bg-green-500 hover:bg-green-600" : "bg-blue-400"
          }`}
        >
          {isFollowing ? "Following" : "Follow"}
        </button>
        <button
          onClick={handleMsgClick}
          className={`clay-btn bg-white !text-slate-500 !shadow-none ring-2 ring-slate-100 hover:ring-slate-200 active:scale-95 transition-all ${
            isMessaging ? "!bg-slate-50" : ""
          }`}
        >
          {isMessaging ? "Close" : "Message"}
        </button>
      </div>

      <div className={`clay-msg-area ${isMessaging ? "expanded" : ""}`}>
        {msgSent ? (
          <div className="text-green-500 font-bold text-center py-8 animate-bounce">
            Message Sent! 🚀
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <textarea
              className="clay-input"
              rows="3"
              placeholder="Say hello..."
            ></textarea>
            <button
              onClick={handleSend}
              className="clay-btn bg-green-400 hover:bg-green-500 w-full active:scale-95"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClayProfile;
