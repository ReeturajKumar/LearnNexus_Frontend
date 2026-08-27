/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'
import React, { useState } from 'react'
import Heading from '../utils/Heading'
import Header from '../components/Header'
import Footer from '../components/Footer/Footer'
import Policy from './Policy'

type Props = {}

const Page = (props: Props) => {
  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(3);

  return (
    <div className="w-full bg-white text-black min-h-screen">
      <Heading
        title={"Privacy Policy - LearnNexus"}
        description={"LearnNexus is a premier platform committed to user privacy, data protection, and transparent platform governance."}
        keywords={"Privacy Policy, Terms of Service, LearnNexus Data Security, GDPR, CCPA"}
      />
      <Header
        route={route}
        setRoute={setRoute}
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
      />
      <Policy />
      <Footer />
    </div>
  )
}

export default Page