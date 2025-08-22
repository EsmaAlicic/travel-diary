import { useNavigate } from "react-router";

const TravelDiaryOverviewPage = () => {

    const navigate = useNavigate();

    return (
        <div>
        <button onClick={()=>navigate('/add-travel')} className="primary-button">+ Add travel diary</button>
        </div>
    )
}

export default TravelDiaryOverviewPage;