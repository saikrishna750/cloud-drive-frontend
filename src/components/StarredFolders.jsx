import { HiOutlineBackspace } from "react-icons/hi";
import { PiFolderSimpleFill } from "react-icons/pi"; 
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import React, { useState, useRef } from "react";
import { API_BASE_URL } from "../../config";

const StarredFolders = (props) => {
    const { folder, onClickFolders, onRenameSuccess } = props;
    const [isDotsClicked, setIsDotsClicked] = useState(false);

    return (
        <>
           <li className="m-2 bg-[#121922] relative flex flex-row w-45 justify-between items-center border border-gray-800 rounded-sm cursor-pointer relative">
                <div onClick={openFolderData} className="p-2 flex flex-row justify-start items-center  w-[100%]">
                    <PiFolderSimpleFill className="text-2xl text-yellow-500"/>
                    <p className="pl-3 text-gray-200">{folder.name}</p>
                </div>
                <div ref={buttonRef} onClick={onClickDotDetails} className="p-2 hover:bg-gray-800">
                    <PiDotsThreeOutlineVerticalFill className="text-white"/>
                </div>
                {isDotsOpen && (
                    <div style={cardStyle} className="bg-gray-900 pb-2 border w-40 border-gray-700 shadow-lg rounded  min-w-[120px] min-h-[100px] flex flex-col">
                        <div className=" flex flex-row justify-between items-center border-b border-gray-700 px-4 py-2">
                            <p className="text-white">{folder.name}</p>
                            <HiOutlineBackspace onClick={()=>setIsDotsOpen(false)} className="text-white text-lg hover:bg-gray-700" />
                        </div>
                        <p onClick={onChangeRename} className="text-black text-white hover:bg-blue-400/10 px-4 py-2">Rename</p>
                        <div className="relative flex flex-row items-center">
                            <p onClick={onChangeStarred} className="text-black w-[100%] text-white hover:bg-blue-400/10 px-4 py-2">Favourite</p>
                            {isStarred && (
                                <div className=" bg-gray-900 border border-gray-600 fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-sm">
                                    <p className="text-white border-b border-gray-700 px-7 p-2 pt-6 pb-4 ">Add <span className="text-blue-500 text-lg">{folder.name}</span> to Favourites </p>
                                    <div className="flex flex-row justify-end p-2 px-6 gap-4 mt-4 mb-2">
                                        <button onClick={onClickCancel} className="text-white border bg-gray-800 rounded-sm border-gray-700 px-3 py-1">Cancel</button>
                                        <button onClick={addTofavourite} className="text-white bg-blue-500 rounded-sm  px-4 py-0 ">Add</button>
                                    </div>
                                    
                                </div>
                            )}
                        </div>
                        <p className="text-black text-white hover:bg-blue-400/10 px-4 py-2">Info</p>
                        <p className="text-black text-white hover:bg-blue-400/10 px-4 py-2">Share</p>
                        <p className="text-black text-white hover:bg-blue-400/10 px-4 py-2">Delete</p>
                    </div>
                )}
            </li>
        </>
    );
}

export default StarredFolders;