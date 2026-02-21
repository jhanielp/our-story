import './App.css';
import HeartCard from './components/HeartCard/HeartCard';
import weMet from './assets/wemet.png';
import firstKiss from './assets/firstKiss.png';
import firstDate from './assets/firstDate.png';
import firstIloveyou from './assets/firstIloveyou.png';
import bear from './assets/bear.jpeg';

import { useState } from 'react';

function App() {
    const [showCards, setShowCards] = useState(true);

    if (showCards)
        return (
            <div className="ios-frame">
                <div className="card-container">
                    <div className="row">
                        <div className="heart-container">
                            <div className="title">We Met</div>
                            <HeartCard image={weMet} />
                        </div>
                        <div className="heart-container">
                            <div className="title">First Kiss</div>
                            <HeartCard image={firstKiss} />
                        </div>
                    </div>
                    <div className="row">
                        <div className="heart-container">
                            <div className="title">First Date</div>
                            <HeartCard image={firstDate} />
                        </div>
                        <div className="heart-container">
                            <div className="title">First "I ♥️ U"</div>
                            <HeartCard image={firstIloveyou} />
                        </div>
                    </div>
                    <div className="row">
                        {' '}
                        <div className="title" onClick={() => setShowCards((prev) => !prev)}>
                            TO BE CONTINUED...(click here for a surprise)
                        </div>
                    </div>
                </div>
            </div>
        );
    else
        return (
            <div className="ios-frame">
                <div className="card-container">
                    <img className="bear" src={bear}></img>
                </div>
            </div>
        );
}

export default App;
