"use client";

import React, { useState } from "react";

interface UserAvatarProps {
  name: string;
  avatarUrl?: string;
  sizeClass: string;
  pixelSize: number;
  roundedClass?: string;
  textSizeClass?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  avatarUrl,
  sizeClass,
  pixelSize,
  roundedClass = "rounded-full",
  textSizeClass = "text-[10px]",
}) => {
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={`Foto profil ${name}`}
        width={pixelSize}
        height={pixelSize}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeClass} ${roundedClass} object-cover flex-shrink-0`}
      />
    );
  }

  return (
    <span
      className={`${sizeClass} ${roundedClass} bg-[#0E4A4B] text-white ${textSizeClass} flex items-center justify-center font-extrabold flex-shrink-0`}
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
};
