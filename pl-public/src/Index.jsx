import { useEffect, useState, createContext, useContext } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

// Import's Pages
import App from './App'

// Context
const AuthContext = createContext();
export const useAuthContext = () => {
	return useContext(AuthContext);
}

export const Index = () => {

	/* --- STATE'S --- */
	const [loggedIn, setLoggedIn] = useState(false);
	const [data_logged, setData_logged] = useState({});

	/* --- ADD AND CONFIG ROUTES --- */
	const routes = createBrowserRouter([
		{
      path: '',
      element: <App/>
    }
	]);

	return (
		<>
			<AuthContext.Provider value={{}}>
				<RouterProvider router={routes} />
			</AuthContext.Provider>
		</>
	)
}
