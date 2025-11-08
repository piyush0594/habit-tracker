import logo from './logo.svg';
import './App.css';
import {BroweserRouter as Router, Route, Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import AddHabit from './components/AddHabit';
import ViewWeekly from './components/ViewWeekly';

import NavBar from './components/NavBar';

function App() {
  return (
   <>
   <NavBar/>
   <div className='container mt-5'>
    <Routes>
      < Route path ='/' element={<AddHabit/>}/>
      < Route path ='/view-weekly' element={<ViewWeekly/>}/>
    </Routes>
   </div>
   </>
  );
}

export default App;
