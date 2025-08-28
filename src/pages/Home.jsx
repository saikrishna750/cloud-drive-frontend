import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie' 
import Folder from '../components/Folder';
import UploadCard from '../components/UploadCard';
import File from '../components/Files';
import Breadcrumbs from '../components/Breadcrumbs';
import { FiHome } from "react-icons/fi";
import { FaRegStar } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { API_BASE_URL } from "../../config";

function Home() {
    const [currentFolder, setCurrentFolder] = useState(null); 
    const [breadcrumbs, setBreadcrumbs] = useState([]);
    const navigate = useNavigate();
    const [folders, setFolders] = useState([]);
    const [files,setFiles] = useState([])
    const [isActive, setIsActive] = useState('home');
    const [starredFolders, setStarredFolders] = useState([]);

    const onSelectclass = 'border border-gray-700 bg-blue-500/10 border-box'
    
    const onClickTab = (tab) => {
        setIsActive(tab);
        // if (tab === 'trash'){
        //     navigate('/profile')
        // }
    }

    useEffect(() => {
        const accessToken = Cookies.get("access_token");
        if (!accessToken) {
            navigate("/login", { replace: true });
        }
    }, [navigate]);

    // Fetch folders/files logic as a function for reuse
    const fetchFolders = async () => {
        const accessToken = Cookies.get("access_token");
        try {
            const response = await fetch(`${API_BASE_URL}/drive/user`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`
                },
                credentials: 'include'
            });
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            const data = await response.json();
            setFolders(data.folders);
            setFiles(data.files);
            // Find and set root folder and breadcrumbs after folders are loaded
            const rootFolder = data.folders.find(folder => (folder.parent_id === null || folder.parent_id === undefined) && folder.name === "root");
            if (rootFolder) {
                setCurrentFolder(rootFolder);
                setBreadcrumbs([rootFolder]);
            } else {
                setCurrentFolder(null);
                setBreadcrumbs([]);
            }
        } catch (error) {
            console.error('Error fetching folders:', error);
            setCurrentFolder(null);
            setBreadcrumbs([]);
        }
    };


    const fetchStarredFolders = async () => {
            const accessToken = Cookies.get('access_token');
            try {
                const response = await fetch(`${API_BASE_URL}/folders/getstarred`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${accessToken}`
                    }
                });
                if (!response.ok) {
                    throw new Error(`Server error: ${response.status}`);
                }
                const data = await response.json();
                setStarredFolders(data);
                console.log(starredFolders)
                // console.log('Starred folders fetched:', data);
            } catch (err) {
                console.error('Error fetching starred folders:', err);
            }
        };

    useEffect(() => {
        fetchStarredFolders();
    }, [])

    useEffect(() => {
        fetchFolders();
    }, []);

    const root = () => {
        console.log("Root folder set:", currentFolder);
        console.log("breadcrumbs:", breadcrumbs);
    }

    const onClickFolders = (folder) => {
        setCurrentFolder(folder)
        setBreadcrumbs(prev => ([...prev, folder]))
    }

    const onChangeBreadcrumb = (breadcrumb) => {
        const index = breadcrumbs.findIndex(eachBreadcrumb => eachBreadcrumb.id === breadcrumb.id);
        setBreadcrumbs(breadcrumbs.slice(0, index + 1));
        setCurrentFolder(breadcrumb);
    } 
    const filteredFolders = folders.filter(folder => folder.parent_id === currentFolder?.id);
    const filteredFiles = files.filter(file => file.folder_id === currentFolder?.id);
    const filteredStarredFolders = folders.filter(folder => starredFolders.some(starred => starred.folder === folder.id));
    console.dir(filteredStarredFolders, {depth:null})

    return (
        <div className='flex flex-row h-screen '>
            <div className='mt-15 bg-[#121922] hidden md:block  border-r border-gray-800 min-w-50'>
                <UploadCard currentFolder={currentFolder} onUploadSuccess={fetchFolders}/>
                <div onClick={() => onClickTab('home')} className = {`${isActive === 'home' && onSelectclass} m-2 rounded-lg flex flex-row items-center mt-5 `}>
                    <FiHome className='text-white text-sm ml-5 mt-3 mb-3'/>
                    <p className='ml-2 text-white'>Home</p>
                </div>
                <div  onClick={() => onClickTab('starred')} className={`${isActive === 'starred' && onSelectclass} m-2 rounded-lg flex flex-row items-center`}>
                    <FaRegStar className='text-white text-sm ml-5 mt-3 mb-3'/>
                    <p className='ml-2 text-white'>Starred</p>
                </div>
                <div onClick={() => onClickTab('trash')} className={`${isActive === 'trash' && onSelectclass} m-2 rounded-lg flex flex-row items-center`}>
                    <FaRegTrashAlt className='text-white text-sm ml-5 mt-3 mb-3'/>
                    <p className='ml-2 text-white'>Trash</p>
                </div>
                <div  onClick={() => onClickTab('sharred')}  className={`${isActive === 'sharred' && onSelectclass} m-2 rounded-lg flex flex-row items-center`}>
                    <MdOutlinePeopleAlt className='text-white text-lg ml-5 mt-3 mb-3'/>
                    <p className='ml-2 text-white'>Sharred</p>
                </div>
            </div>

            {isActive === 'home' &&  (
                <div className='w-screen mt-15 flex flex-col'>
                <div className=' bg-[#121922] p-3 border-b border-gray-800'>
                    <ul className='flex flex-row p-1'>
                         {breadcrumbs.map((breadcrumb) => (
                            <Breadcrumbs key={breadcrumb.id} breadcrumb={breadcrumb} onChangeBreadcrumb={onChangeBreadcrumb}/>
                        ))}
                    </ul>
                </div>

                <div className='overflow-y-auto flex-1 bg-[#0b1117] p-4'>
                   {filteredFolders.length > 0 
                   &&( <p className='text-white ml-5 pb-2'>Folders</p>) }

                    <ul className='flex flex-row flex-wrap gap-x-15'>
                        {folders.filter(folder => folder.parent_id === currentFolder.id).map(each => (
                            <Folder 
                            key={each.id} 
                            onClickFolders={onClickFolders} 
                            folder={each} 
                            currentFolder={currentFolder} 
                            breadcrumbs={breadcrumbs}
                            onRenameSuccess={fetchFolders}
                             />
                        ))}
                    </ul>
                   {filteredFiles.length > 0 && (<p className='text-white ml-5 mt-6 mb-4'>Files</p>)}
                    <ul>
                        {files.filter(file => file.folder_id === currentFolder.id).map(file => (
                            <File key={file.id} file={file} />
                        ))}
                    </ul>
                </div>     
            </div>
            )}

           {isActive === 'starred' && (
            <>
                 <div className='overflow-y-auto flex-1 bg-[#0b1117] p-4'>
                   {filteredFolders.length > 0 
                   &&( <p className='text-white ml-5 pb-2'>Folders</p>) }

                    <ul className='flex flex-row flex-wrap gap-x-15'>
                        {folders.filter(folder => folder.parent_id === currentFolder.id).map(each => (
                            <Folder 
                            key={each.id} 
                            onClickFolders={onClickFolders} 
                            folder={each} 
                            currentFolder={currentFolder} 
                            breadcrumbs={breadcrumbs}
                            onRenameSuccess={fetchFolders}
                             />
                        ))}
                    </ul>
                   {filteredFiles.length > 0 && (<p className='text-white ml-5 mt-6 mb-4'>Files</p>)}
                    <ul>
                        {files.filter(file => file.folder_id === currentFolder.id).map(file => (
                            <File key={file.id} file={file} />
                        ))}
                    </ul>
                </div>     
            </>
           )}

        </div>
    )
}

export default Home