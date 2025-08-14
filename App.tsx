import React from 'react';
import './App.css';
//import DisplayPrice from './components/DisplayPrice';
//import StatusBadge from './components/StatusBagde';
//import InputField from './components/InputField';
//import FruitList  from './components/FruitList';
//import PeopleList  from './components/PeopleList';
//import ScoreList from './components/ScoreList';
//import ForEachList from './components/ForEachList';
//import ForLoopList from './components/ForLoopList';
import UncontrolledForm from './components/UncontrolledForm';


function App() {
  return (
    <div>
{/*  <DisplayPrice  price={99.99} isDiscounted={true}/>
  <DisplayPrice  price={1000} isDiscounted={false}/>
  <StatusBadge status= 'inactive' />
    <StatusBadge status= 'active' />
    <InputField  error/>
    <FruitList />
    <PeopleList />
    <ScoreList />
    <ForEachList />
    <ForLoopList/>*/}
    <UncontrolledForm />
        </div>
  )
}

export default App;
