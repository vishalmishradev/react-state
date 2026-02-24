import React from "react";

const VideoCard = ({ info }) => {

  if (!info) return null;

  const { snippet, statistics } = info;

  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="p-2 m-2 shadow-lg w-72">
      
      <img
      className="rounded-lg"
        alt="thumbnail"
        src={thumbnails.medium.url}
      />

      <ul> 
        <li className="font-bold py-2">{title}</li>
        <li>{channelTitle}</li>
        <li>Views: {statistics.viewCount}</li>
      </ul>

    </div>
  );
};

export default VideoCard;