import React from 'react';
import { use } from 'react';

const Users2 = ({userPromise}) => {
    const users = use(userPromise);
    console.log('User data loading:', users);
    return (
        <div>
            <h3>Heello User2</h3>
        </div>
    );
};

export default Users2;