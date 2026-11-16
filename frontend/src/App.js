import React from 'react';
import Login from './pages/Login';
import AccueilAdmin from './pages/AccueilAdmin';
import AccueilEnseignant from './pages/AccueilEnseignant';

function App(){
  return(
   <div>
    <Login/>
    <AccueilAdmin/>
    <AccueilEnseignant/>
   </div>
  );
}

export default App;
