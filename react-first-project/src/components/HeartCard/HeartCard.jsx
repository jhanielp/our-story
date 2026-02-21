import './HeartCard.css';
function HeartCard({ image }) {
    return (
        <div className="heart">
            <img src={image} alt="heart" />
        </div>
    );
}

export default HeartCard;
