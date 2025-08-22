import { useState } from "react";


const CreateTravelDiaryPage = () => {
    const [destination, setDestination] = useState('');
    const [fromDate, setFromDate] = useState('');

    console.log(destination);

    return(
        <div>
            <h3>Add travel</h3>
            <div className="input-wrapper">
            <label  for="name" className="input-label">Naziv destinacije</label>
            <input className="input" type="text" placeholder="Unesi ime destinacije" value={destination} onChange={(event) => setDestination(event.target.value)} />
            </div>
            <div className="input-wrapper">
            <input className="input" type="date" placeholder="Unesi ime destinacije" value={destination} onChange={(event) => setDestination(event.target.value)} />
            </div>
        </div>
    )
};

export default CreateTravelDiaryPage;