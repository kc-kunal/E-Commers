import React from 'react'

function Contact() {
  return (
    <div  className='w-full h-[75vh] flex justify-center items-center'>
        <form action='https://formspree.io/f/mnnbqgpb' method='POST' className='flex justify-center items-center flex-col gap-4 w-[320px] h-[240px] rounded-lg p-3 bg-[rgba(38,45,52,0.42)] shadow-2xl shadow-black/70'>
          <input type='text' placeholder='Enter Name' name='User-name' required className='w-[300px] h-[35px] outline-none border-[2px]  border-[rgb(23,28,33)]  px-3 rounded-lg text-[rgb(23,28,33)]'/>
          <input type='email' placeholder='Enter email' name='Email' required className='w-[300px] h-[35px] outline-none  px-3 rounded-lg border-[2px] border-[rgb(23,28,33)] text-[rgb(23,28,33)]'/>
          <textarea name='Message' placeholder='Message' required className='w-[300px] h-[35px] outline-none border-[2px] border-[rgb(23,28,33)] px-3 pt-1 rounded-lg text-[rgb(23,28,33)]'></textarea>
          <button className='px-4 py-2 bg-[rgb(23,28,33)] hover:bg-[rgba(23,28,33,0.67)] rounded-lg text-white '>Submit</button>
        </form>
    </div>
  )
}

export default Contact;