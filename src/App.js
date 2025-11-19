import './App.css';
import Iphone from './components/prod-iPhone';
import Ball from './components/prod-ball';
import Capibara from './components/prod-capibara';
import Coffee from './components/prod-coffee';
import MacBook from './components/prod-Macbook';
import Nike from './components/prod-nike';
import Ps5 from './components/prod-ps5';

function App() {

  const item = [
    <Ball/>,
    <Capibara/>,
    <Coffee/>,
    <Iphone/>,
    <MacBook/>,
    <Nike/>,
    <Ps5/>
  ];
  return (  
        <div className='products'>{item}</div>

  );
}

export default App;
