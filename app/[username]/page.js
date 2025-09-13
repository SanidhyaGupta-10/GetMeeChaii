import React from 'react'

export default async function Username({ params: { username } }) {
  return (
    <>
      <div className='w-full relative'>
        <img className='w-full h-[350] object-cover relative' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/18.gif?token-hash=q31uRnt35F_Pdc60K_I3zrUrxG_xPh4kfmL4R1h0Nlk%3D&token-time=1759536000" alt="" />
        <div className='absolute -bottom-10  right-[47%]'>
          <img className='w-[100px] border border-white rounded-full ' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/aa52624d1cef47ba91c357da4a7859cf/eyJoIjozNjAsInciOjM2MH0%3D/4.gif?token-hash=FyaeB1FXqSmsQrF4nNXTY3azQNwdSYjN_UG1LMmsX_8%3D&token-time=1758844800" alt="" />
        </div>
      </div>

      <div className='info flex justify-center items-center mt-15 mb-5 flex-col gap-2'>
        <div className='font-bold text-lg'>
          @{username}
        </div>
        <div className="text-slate-400">
          Creating Animated art of VTT's
        </div>
        <div className="text-slate-400">
          9719 members82 post$15, 450/release
        </div>
      </div>

      <div className='payment flex w-[80%] text-white  gap-3 mx-auto pb-5'>
        <div className="supporters w-1/2 bg-slate-800 rounded-2xl p-5">
          <h2 className="font-bold text-2xl  my-5">
            Supporters
          </h2>
          <ul>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar"/>Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar"/>Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar" />Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar" />Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar" />Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
            <li className="flex items-center gap-1"><img width={55} src="/avatar.gif" alt="avatar" />Joe donated $30 with message "I Support you bro. Lots of ❤️"</li>
          </ul>
        </div>
        <div className="make-payment w-1/2 bg-slate-800 rounded-2xl p-5">
          <h2 className="text-2xl font-bold my-5">Make Payment</h2>
          <div className="flex gap-2 flex-col">
            <input type="text" className='bg-slate-900 rounded-lg p-5 w-full' placeholder='Enter Amount' />
            <input type="text" className='bg-slate-900 rounded-lg p-5 w-full' placeholder='Enter Name' />
            <input type="text" className='bg-slate-900 rounded-lg p-5 w-full' placeholder='Enter Message' />
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center me-2 mb-2">Pay</button>
          </div>
          <div className="flex gap-3 mt-5">
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">20$</button>
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">50$</button>
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">100$</button>
            <button className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">10$</button>
          </div>
        </div>
      </div>
    </>
  )
}
