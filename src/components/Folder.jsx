import React, {useState, useRef} from "react";
import Cookies from 'js-cookie';
import { PiFolderSimpleFill } from "react-icons/pi"; 
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { HiOutlineBackspace } from "react-icons/hi";
import { API_BASE_URL } from "../../config";

const Folder = props => {
    const { folder, onClickFolders, onRenameSuccess } = props;
    const [isDotsOpen, setIsDotsOpen] = useState(false);
    const buttonRef = useRef(null);
    const [cardStyle, setCardStyle] = useState(null);
    const [isRenaming, setIsRenaming] = useState(false);
    const [renameInput, setRenameInput] = useState('');
    const [isStarred, setIsStarred] = useState(false);
    const cardHeight = 150;

    const openFolderData = () => { 
        onClickFolders(folder)
    }
   
    // Show popup dynamically based on available viewport, relative to parent li
    const onClickDotDetails = () => {
        setIsDotsOpen(prev => !prev);
        if (buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;

            if (spaceBelow >= cardHeight) {
                setCardStyle({ position: 'absolute', top: '100%', right: 0, marginTop: '5px', zIndex: 1000 });
            } else if (spaceAbove >= cardHeight) {
                setCardStyle({ position: 'absolute', bottom: '100%', right: 0, marginBottom: '5px', zIndex: 1000 });
            } else {
                setCardStyle({ position: 'absolute', top: '100%', right: 0, marginTop: '5px', zIndex: 1000 });
            }
        }

    }

    const onChangeRename = () => {
        setIsDotsOpen(false)
        setIsRenaming(prev => !prev)
    }

    const renameFolder =  async () => { 
        if (!renameInput.trim()) {
            alert('Please enter a new folder name.');
            return;
        }
        setIsDotsOpen(false)
        setIsRenaming(false)
        const accessToken = Cookies.get('access_token')
        try {
            const response = await fetch(`${API_BASE_URL}/folder/rename`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify({ folderId: folder.id, newName: renameInput })
            })
            const data = await response.json()
            if (response.ok) {
                if (onRenameSuccess) onRenameSuccess();
            } else {
                alert(data.error || 'Failed to rename folder.');
            }
            console.log('Folder renamed:', data);
        }
        catch (err){
            alert('Error renaming folder.');
            console.error('Error renaming folder:', err);
        }
    }

    const onChangeStarred = () => {
        setIsStarred(prev => !prev)
    }

    const addTofavourite = async () => {
        const accessToken = Cookies.get('access_token')
        if (isStarred){
            try{
                const response = await fetch(`${API_BASE_URL}/folders/starred`, {
                    method:'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${accessToken}`
                    },
                    body: JSON.stringify({folderId: folder.id})
                })
                if (response.ok){    
                    console.log('folder added to favourite');
                }
            }
            catch (err){
                console.error('Error adding to favourite:', err);
            }
        }
        // else{
        //     try{
        //         const response = await fetch('http://localhost:3000/folders/unstarred', {
        //             method:'DELETE',
        //             headers: {
        //                 'Content-Type': 'application/json',
        //                 Authorization: `Bearer ${accessToken}`
        //             },
        //             body: JSON.stringify({folderId: folder.id})
        //         })
        //         if (response.ok){    
        //             console.log('folder removed from favourite');
        //         }
        //     }
        //     catch (err){
        //         console.error('Error adding to favourite:', err);
        // }
        // }
        setIsStarred(false)
        setIsDotsOpen(false)
    }

    const onClickCancel = () => {
        setIsStarred(false)
        setIsDotsOpen(false)
    }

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
            {isRenaming && (
                <div  className='bg-gray-700 px-10 py-6 rounded-sm fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border z-[2000]'>
                    <p className='text-white mb-3'>Rename Folder</p>
                    <input type="text" 
                        onChange={(e) => setRenameInput(e.target.value)}
                        placeholder="Enter folder name" 
                        className='border text-white p-2'
                    />
                    <div className='flex flex-row justify-end gap-6 mt-5'> 
                        <button onClick={onChangeRename} className='border border-0 text-white'>Cancel</button>
                        <button onClick={renameFolder} className='border border-0 text-white'>Rename</button>
                    </div>
                </div>
            )}
        </>
    )
}

export default Folder