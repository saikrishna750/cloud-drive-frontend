
import { useState } from 'react';
import Cookies from 'js-cookie';
import { API_BASE_URL } from '../../config';


const Profile = () => {
    const [email, setEmail] = useState('');
    const [userId, setUserId] = useState('');

    const getUserDetails = async () => {
        const accessToken = Cookies.get("access_token");
        try {
            const response = await fetch(`${API_BASE_URL}/profile`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${accessToken}`
                },
                credentials: 'include'
            });
            if (!response) {
                console.error('No response received from fetch');
                return;
            }
            let data;
            try {
                data = await response.json();
                console.log(data);
            } catch (jsonError) {
                console.error('Failed to parse JSON:', jsonError);
                return;
            }
            if (response.ok) {
                const user = data.userDetails;
                console.log('User Details:', user);
                setEmail(user.email);
                setUserId(user.id);
            } else {
                console.error(`Server error: ${response.status}`, data);
            }
        } catch (error) {
            console.log('Error during fetch:', error);
        }
    }

    return (
        <div className='h-screen pt-8 pl-3'>
            <p className='text-black'>get user Details</p>
            <button onClick={getUserDetails} >profile</button>
            <p>{email}</p>
            <p>{userId}</p>
        </div>
    )
} 

export default Profile;

