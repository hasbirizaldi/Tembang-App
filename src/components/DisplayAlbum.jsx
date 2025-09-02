import React, { useContext } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { albumsData, assets, songsData } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const DisplayAlbum = () => {
  const { id } = useParams();
  const albumData = albumsData[id];
  const { playWithId } = useContext(PlayerContext);

  return (
    <>
      <Navbar />
      <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
        <img src={albumData.image} className="w-48 rounded" alt="" />
        <div className="flex flex-col">
          <p>Playlist</p>
          <h2 className="text-4xl font-bold mb-4 md:text-5xl">{albumData.name}</h2>
          <h4>{albumData.desc}</h4>
          <p className="mt-1">
            <img src={assets.spotify_logo} className="inline-block w-5" alt="" />
            <p>Tembang App</p>
            ◽14.987.611 likes ◽<b>50 songs,</b>
            about 2 hour 30 min
          </p>
        </div>
      </div>
      <div className="grid [grid-template-columns:300px_1fr] sm:[grid-template-columns:400px_1fr_1fr_1fr] mt-10 mb-4 pl-2 text-[#a7a7a7]">
        <p>
          <b className="mr-4">#</b>Title
        </p>
        <p className="hidden sm:block">Album</p>
        <p className="hidden sm:block">Date Added</p>
        <img src={assets.clock_icon} className="m-auto w-4 " alt="" />
      </div>
      <hr />
      {songsData.map((item, index) => (
        <div onClick={() => playWithId(item.id)} key={index} className="grid [grid-template-columns:300px_1fr] sm:[grid-template-columns:400px_1fr_1fr_1fr] gap-2 p-2 items-center text-[#7a7a7a] hover:bg-[#ffffff2b] cursor-pointer">
          <p className="text-white w-[400px] flex items-center">
            <b className="mr-4 text-[#a7a7a7]">{index + 1}</b>
            <img src={item.image} className="inline w-10 mr-3" alt="" />
            <span className="text-sm truncate sm:truncate ">{item.name}</span>
          </p>
          <p className="text-[12px] hidden sm:block">{albumData.name}</p>
          <p className="text-[12px] hidden sm:block">5 days ago</p>
          <p className="text-[12px] text-center">{item.duration}</p>
        </div>
      ))}
    </>
  );
};

export default DisplayAlbum;
