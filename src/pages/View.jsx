import { useLocation, useNavigate } from "react-router-dom";

const View = () => {
    const location = useLocation();
    const navigate = useNavigate();


    const onClickGoBack = () => {
        navigate('/', { replace: true });
    }

    const file = location.state && location.state.fileUrl
        ? { file_url: location.state.fileUrl }
        : location.state;

    return (
        <>
            <div className="h-screen flex flex-col items-center justify-center rounded-sm"> 

                <div className=" h-[90vh] w-[80vw] rounded-sm">
                     {file && (
                        <>
                            {/* {file.name && <p>{file.name}</p>}
                            {file.file_url && <p>{file.file_url}</p>}
                            {file.mime_type && <p>{file.mime_type}</p>} */}
                            {file.file_url && (
                                <iframe 
                                    src={`${file.file_url}#toolbar=0`}
                                    title="File Preview"
                                    width="100%"
                                    height="100%"
                                    style={{backgroundColor: 'white'}}
                                />
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    )
}

export default View