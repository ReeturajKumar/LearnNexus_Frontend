/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC } from 'react'
import {Modal,Box} from "@mui/material"

type Props = {
  open: boolean,
  setOpen: (open:boolean) => void
  activeItem: any;
  component: any;
  setRoute?: (route: string) => void
}

const CustomModal: FC<Props> = ({open,setOpen,setRoute,component:Component}) => {
  return (
   <Modal
   open= {open}
   onClose={() => setOpen(false)}
   aria-labelledby= "modal-modal-title"
   aria-describedby= "modal-modal-description"
   >
    <Box
      className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] sm:w-[90%] max-w-[450px] bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 outline-none font-sans text-black max-h-[92vh] overflow-y-auto shadow-2xl" 
    >
      <Component setOpen={setOpen} setRoute = {setRoute}/>
    </Box>

   </Modal>
  )
}

export default CustomModal