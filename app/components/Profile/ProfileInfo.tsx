/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import avatarDefault from "../../../public/assets/avatar.webp";
import { AiOutlineCamera } from "react-icons/ai";
import { styles } from "@/app/styless/style";
import { useEditProfileMutation, useUpdateAvatarMutation } from "@/redux/features/user/userApi";
import { useAuthUser } from "@/hooks/useAuthUser";
import toast from "react-hot-toast";

type Props = {
  avatar: string | null;
  user: any;
};

const ProfileInfo: FC<Props> = ({ avatar, user }) => {
  const [name, setName] = useState(user?.name);
  const [localAvatar, setLocalAvatar] = useState(user?.avatar?.url || avatar);
  const [updateAvatar, { isSuccess, error }] = useUpdateAvatarMutation();
  const [editProfile, {isSuccess:success, error:updateError}] = useEditProfileMutation()
  const { user: loadedUser, refetch } = useAuthUser();

  const imageHandler = async (e: any) => {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        const newAvatar = fileReader.result;
        setLocalAvatar(newAvatar);
        updateAvatar(newAvatar);
      }
    };
    fileReader.readAsDataURL(e.target.files[0]);
  };

  useEffect(() => {
    if (isSuccess || success) {
      refetch(); // Fetch updated user data
    }
    if (error) {
      console.log(error);
    }

    if(success){
      toast.success("Profile updated successfully")
    }
  }, [isSuccess, error, refetch, success]);

  useEffect(() => {
    if (loadedUser) {
      setLocalAvatar(loadedUser.avatar?.url || avatarDefault);
    }
  }, [loadedUser, avatar]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if(name !== ""){
      await editProfile({
        name:name,
      })
    }
  };

  return (
    <>
      <div className="w-full flex items-center justify-center">
        <div className="relative">
          <Image
            src={localAvatar}
            alt="Avatar"
            width={120}
            height={120}
            className="w-[120px] h-[120px] rounded-full object-cover cursor-pointer border-[#8f9785] border-4"
          />
          <input
            type="file"
            onChange={imageHandler}
            className="hidden"
            id="avatar"
            name="avatar"
            accept="image/png, image/jpeg, image/jpg, image/webp"
          />
          <label htmlFor="avatar">
            <div className="w-[32px] h-[32px] bg-[#8f9785] text-white rounded-full absolute bottom-1 right-1 flex justify-center items-center cursor-pointer">
              <AiOutlineCamera className="z-1" size={18} />
            </div>
          </label>
        </div>
      </div>
      <br />
      <br />
      <div className="w-full pl-6 800px:pl-10 font-sans">
        <form onSubmit={handleSubmit}>
          <div className="md:w-[50%] m-auto block pb-4">
            <div className="w-[100%]">
              <label className="block pb-1 text-black font-semibold"> Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`${styles.input} !w-[95%] mb-4 800px:mb-0`}
              />
            </div>
            <div className="w-[100%] mt-4">
              <label className="block pb-2 text-black font-semibold">Email Address</label>
              <input
                type="text"
                value={user?.email}
                className={`${styles.input} !w-[95%] mb-4 800px:mb-0 opacity-70 cursor-not-allowed bg-gray-100`}
                required
                disabled
              />
            </div>
            <input
              type="submit"
              value="Update Profile"
              required
              className={`w-full md:w-[250px] h-[45px] bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold rounded-xl mt-8 font-sans cursor-pointer transition-all duration-200`}
            />
          </div>
        </form>
      </div>
    </>
  );
};

export default ProfileInfo;
