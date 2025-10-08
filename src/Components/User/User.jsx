import React from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
    const userStyle = {
        border: '2px solid white',
        borderRadius: '20px',
        padding: '10px',
        margin: '10px',
        color: 'white'
    }
    return (
       <div className=''>
         <div style={userStyle} >
            <h3>Name: {user.name}</h3>
            <h3>Email: {user.email}</h3>
            <h3>P. Number: {user.phone}</h3>
            {/* <h3>Adress: {user.address}</h3> */}

        <Link to={`/users/${user.id}`}>Show Details</Link>
        </div>
       </div>
    );
};

export default User;