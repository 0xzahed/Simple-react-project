import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <h3>This Is Root</h3>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;