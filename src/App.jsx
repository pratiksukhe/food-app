import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Body from './components/Body';
import About from './components/About';
import Contact from './components/Contact';
import { Outlet } from 'react-router-dom';
import UserContext from './utils/UserContext';
import { Provider } from 'react-redux';
import appStore from './utils/AppStore';


function App() {
  const [userName, setUserName] = useState('');

  return (
    <Provider store={appStore}>
        <UserContext.Provider value={{loggedInUser: userName, setUserName}}>
          <div className='app'>
            <Header/>
            <Outlet/>
          </div>
        </UserContext.Provider>  
    </Provider>
  )
}

export default App;
