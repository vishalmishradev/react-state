import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const dispach = useDispatch();

  useEffect(() => {
    dispach(closeMenu());
  }, []);
  return (
    <div className="px-5">
      <iframe
        width="1200"
        height="615"
        src={"https://www.youtube.com/embed/"+searchParams.get("v") + "?autoplay=1&mute=1&controls=1&rel=0"}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default WatchPage;
