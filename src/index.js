import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Hello from './hello/hello';
import TextField from './Forms/TextField';
import Form from "./Forms/Form";
import Fruit from './fruit/fruit';
import Counter from './Counter/Counter';
import Event from './Events/Event';
import FruitList from './fruit/FruitList';


const root = ReactDOM.createRoot(document.getElementById('root'));

const fruitsArray = [
  'lemon',
  'Orange',
  'Apple',
  'Water Melon'
]
root.render(
  <React.StrictMode>
    <App />
     <Hello lastName="salah" />
      <Hello lastName="ali" />
    <Hello lastName="said" />
    <TextField inputName="firstName" inputLabel="First Name">
      Veuillez saisir votre prénom 
    </TextField>
    <TextField inputName="lastName" inputLabel="Last Name">
      Learn
    </TextField> 
    <Fruit fruits={fruitsArray} />
    <Counter />
    <Event /> 
    <Form />
    <FruitList />


  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
