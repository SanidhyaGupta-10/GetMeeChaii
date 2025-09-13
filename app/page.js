import Image from "next/image";

// Cannot Complete it😢 cuz lack of Razorpay 
// but in future I will complete it

export default function Home() {
  return (
   <>
    <div className="flex justify-center flex-col items-center gap-3 h-[42vh] text-white">
      <div className="text-4xl font-bold flex justify-center items-center gap-2">
        Buy Mee a Cha!
      <span>
        <img src="./tea.gif" alt="gif" width={80} />
      </span>
      </div>
      <p>Your Crowdfunding platform for creators. Get funded by your fans & followers. Start Now!</p>
      <div className=" space-x-4">
       <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Get Started</button>
       <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
      </div>
    </div>
      <div className="bg-white h-[2px] opacity-15"></div>

      <div className="text-white container mx-auto py-20">
        <h2 className="font-bold text-2xl text-center mb-14">Your fans can buy you a Cha!</h2>
        <div className="flex gap-2 justify-evenly flex-wrap">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./man.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./coin.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./group.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
        </div>
      </div>
       <div className="bg-white h-[2px] opacity-15"></div>
      <div className="text-white container mx-auto py-20">
        <h2 className="font-bold text-2xl text-center mb-14">Learn more About us</h2>
        <div className="flex gap-2 justify-evenly flex-wrap">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./man.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./coin.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img src="./group.gif" className=" bg-slate-400 rounded-full p-2" width={88} alt="man"/>
            <p className="font-bold">
              Your fans wants to support you
            </p>
            <p className="font-bold">
              Your fans are available to for you and help you
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white h-[2px] opacity-15"></div>
      <div className="text-white container mx-auto py-20">
        <h1 className="font-bold text-2xl text-center mb-14">Learn more About us</h1>
        <div className="flex gap-2 justify-evenly flex-wrap">
          <div className="item ">
           <iframe width="400" height="315" src="https://www.youtube.com/embed/UrsmFxEIp5k?si=x9_gD_aXGwGZfgqv" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <div className="item">
          <iframe width="400" height="315" src="https://www.youtube.com/embed/hKB-YGF14SY?si=dsT8GFc1bxx9Xmnp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <div className="item">
           <iframe width="400" height="315" src="https://www.youtube.com/embed/aZb0iu4uGwA?si=uDlqEUhaU2dLGV8g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
   </>
  );
}
