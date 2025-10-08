import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    console.log(user);
    return (
        <div className='bg-cyan-500 text-white rounded-xl'>
            <h3 className='text-center font-bold bg-fuchsia-400 rounded-xl '>User Details</h3>
            <h5>Name:{user.name}</h5>
            <h3>Phone: {user.phone}</h3>
            <h5>Website: {user.website}</h5>
        </div>
    );
};

export default UserDetails;