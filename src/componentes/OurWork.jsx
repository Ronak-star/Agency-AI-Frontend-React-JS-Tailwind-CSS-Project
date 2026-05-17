import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'framer-motion'

const OurWork = () => {

  const workData = [
    {
      title: 'Mobile app marketing',
      description:
        'We turn bold ideas into powerful digital solutions that connect and engage.',
      image: assets.work_mobile_app
    },

    {
      title: 'Dashboard management',
      description:
        'We help you execute your plan and deliver better business results.',
      image: assets.work_dashboard_management
    },

    {
      title: 'Fitness app promotion',
      description:
        'We help you create a marketing strategy that drives growth.',
      image: assets.work_fitness_app
    },
  ]

  return (

    <motion.div

      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}

      id='our-work'

      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-32 text-gray-700 dark:text-white'
    >

      <Title
        title='Our latest work'
        desc='From strategy to execution, we craft digital solutions that move your business forward.'
      />

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>

        {workData.map((work, index) => (

          <motion.div

            key={index}

            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}

            transition={{
              duration: 0.5,
              delay: index * 0.2
            }}

            viewport={{ once: true }}

            className='cursor-pointer'
          >

            <div className='overflow-hidden rounded-xl'>

              <img
                src={work.image}
                alt={work.title}
                className='w-full rounded-xl hover:scale-110 transition-all duration-500'
              />

            </div>

            <h3 className='mt-3 mb-2 text-lg font-semibold'>
              {work.title}
            </h3>

            <p className='text-sm opacity-60 w-5/6'>
              {work.description}
            </p>

          </motion.div>

        ))}

      </div>

    </motion.div>
  )
}

export default OurWork