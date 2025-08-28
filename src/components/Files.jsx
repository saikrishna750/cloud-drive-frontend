import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { MdInsertDriveFile } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { API_BASE_URL } from "../../config";

const File = props => {
    const {file } = props;
    const navigate = useNavigate();
    // const [isDotsClicked, setIsDotsClicked] = useState(false);

    const onClickFileOpen = (file) => {
        // window.open(file.file_url, 'noopener,noreferrer');
       navigate('/view', { state: file });
       console.log(file);
    }

    // const onOpenDetails = () => {
    //     setIsDotsClicked(!isDotsClicked);
    //     console.log(isDotsClicked)
    // }
 
    return (
        <>
            <li onClick={() => onClickFileOpen(file)} className="flex flex-row justify-between m-2 items-start p-1 w-40 pb-18 m-1 border border-gray-800 bg-[#121922] rounded-sm cursor-pointer">
                <p className="text-gray-200">{file.name}</p>
                <div className="p-1">
                <PiDotsThreeOutlineVerticalFill className="text-white"/>
                </div>
            </li>
            {/* {isDotsClicked && (
                <div className="absolute bg-white">
                    <p className="text-white">kkk</p>
                    <p className="text-white">ddhdd</p>
                </div>
            )} */}
           
        </>
        
    )
}

export default File