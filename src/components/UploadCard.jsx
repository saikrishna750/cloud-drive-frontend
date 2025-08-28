import { useEffect, useState, useRef } from 'react'
import { FaPlus } from "react-icons/fa6";
import { TiArrowBack } from "react-icons/ti";
import Cookies from 'js-cookie';
import { API_BASE_URL } from "../../config";

const UploadCard = (props) => {
    const { currentFolder, onUploadSuccess } = props;
    const [uploadForm, setUploadForm] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');
    const [isCreatingFolder, setIsCreatingFolder] = useState(false);

    const onClickUpload = () => {
        setUploadForm(prev => !prev);
    }

    async function handleFileUpload(e) {
        const file = e.target.files[0];
        if (!file) {
            alert("Please select a file to upload.");
            return;
        }
        if (!currentFolder || !currentFolder.id) {
            alert("Please select a folder first.");
            return;
        }
        const accessToken = Cookies.get("access_token");
        const formData = new FormData();
        formData.append('file', file);
        formData.append("folder_id", currentFolder.id);
        try {
            const response = await fetch(`${API_BASE_URL}/files/upload`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
                body: formData
            });
            const data = await response.json();
            alert(data.message);
            alert('File uploaded successfully.');
            if (onUploadSuccess) onUploadSuccess();
        } catch (error) {
            alert('File upload failed.');
            console.error('File upload error:', error);
        }
    }

    const onChangeFolderName = (e) => {
        setNewFolderName(e.target.value); 
    }

    const onClickCreateFolder = () => {
        setIsCreatingFolder(prev => !prev);
        if (uploadForm === true){
            setUploadForm(false)
        }
    }


    const handleCreateFolder = async () => {
        const accessToken = Cookies.get("access_token");
        if (newFolderName === '') {
            alert("Please enter a folder name.");
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/folders/create`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify({ name: newFolderName, parent_id: currentFolder.id })
            });
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            const data = await response.json();
            alert("upload successful")
            setNewFolderName('');
            setIsCreatingFolder(false);
            if (onUploadSuccess) onUploadSuccess();
        } catch (error) {
            console.error('Error creating folder:', error);
        }
    }


    return (
        <>
            <div className="rounded-sm flex flex-col justify-start width-100 ml-3 mt-3 items-start ">
            <button onClick={onClickUpload} className='flex flex-row items-center p-2 rounded-sm outline-none rouned-md pl-7 pr-14  bg-blue-300 mt-4'>
                <FaPlus />
              <p className='ml-2 '>new </p>
            </button>
            {uploadForm && (
                <div className="text-white rounded-sm absolute bg-slate-800 border border-gray-400 left-10 top-20">
                    <div className='flex flex-row justify-end items-center'>
                        <button onClick={onClickUpload} className='p-1 pr-2 text-2xl text-gray-300 hover:text-white'>
                        <TiArrowBack />
                    </button>
                    </div>
                    
                    <div  className='py-1 px-10 hover:bg-gray-600'>
                         <label htmlFor="fileupload">Upload File</label>
                    </div>
                    <input id="fileupload" type="file" onChange={handleFileUpload} className='text-white hidden' />
                    <p onClick={onClickCreateFolder} className='py-1 mb-1 px-10 hover:bg-gray-600'>Create Folder</p>
                </div>
            )}
            {isCreatingFolder && (
                <div  className='bg-gray-700 px-10 py-6 rounded-sm fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border z-[2000]'>
                    <p className='text-white mb-3'>New Folder</p>
                    <input type="text" 
                        onChange={onChangeFolderName} 
                        placeholder="Enter folder name" 
                        className='border text-white p-2'
                    />
                    <div className='flex flex-row justify-end gap-6 mt-5'> 
                        <button onClick={onClickCreateFolder} className='border border-0 text-white'>Cancel</button>
                        <button onClick={handleCreateFolder} className='border border-0 text-white'>Create</button>
                    </div>
                </div>
            )}
            </div>
        </> 
    )
}

export default UploadCard;