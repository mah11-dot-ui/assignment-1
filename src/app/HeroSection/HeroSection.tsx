import React from 'react'
import Image from 'next/image'
import BannerImg from '../../assets/mahmoooood-removebg-preview.png'

const HeroSection = () => {
  return (
    <div className='max-w-7xl mx-auto flex items-center justify-between mb-20'>
        <div className='text'>
            <p className='text-xl font-bold mb-2 text-gray-500'>Hello I'm</p>
            <h1 className='text-5xl font-bold mb-2'>Mahmood Hassan</h1>
            <p className='max-w-2xl p-1.5'>I design and build modern web applications — from sleek frontends to
          robust backends. Let&apos;s turn your idea into a product people love.</p>
        </div>
        <div className='image'>
          <Image width={400} src={BannerImg} alt="Hardy Vai" />
        </div>
    </div>
  )
}

export default HeroSection