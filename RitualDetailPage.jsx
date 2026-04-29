import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./DetailPages.css";

function RitualDetailPage() {
    const { ritualId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [ritualId]);

    const ritualData = {
        "full-moon": {
            symbol: "🌕",
            title: "Full Moon Ceremony",
            description: "Release what no longer serves",
            fullDescription:
                "The Full Moon is a time of release, completion, and emotional clearing.",
            benefits: ["Emotional release", "Closure of cycles", "Clarity and peace"],
            whatToExpect: ["Guided meditation", "Release ritual", "Cleansing practice"],
            whatYouNeed: ["Quiet space", "Journal", "Candle"],
            bestFor: ["Letting go", "Emotional healing"],
            duration: "60 minutes",
            price: "₹999",
            includes: ["Guided ritual", "PDF guide"],
        },

        "new-moon": {
            symbol: "🌑",
            title: "New Moon Manifestation",
            description: "Set intentions and manifest desires",
            fullDescription:
                "The New Moon is a powerful time for new beginnings and manifestation.",
            benefits: ["Clarity of goals", "Manifestation energy", "Fresh starts"],
            whatToExpect: ["Intention setting", "Manifestation ritual"],
            whatYouNeed: ["Journal", "Candle", "Water"],
            bestFor: ["New beginnings", "Manifestation"],
            duration: "60 minutes",
            price: "₹999",
            includes: ["Ritual guide"],
        },

        "chakra-balancing": {
            symbol: "🌈",
            title: "Chakra Balancing Ritual",
            description:
                "Align and harmonize your seven energy centers for optimal flow.",
            fullDescription: "Your seven chakras are energy centers...",
            benefits: ["Release blockages", "Vitality", "Emotional balance"],
            whatToExpect: ["Meditation", "Color healing", "Crystal work"],
            whatYouNeed: ["Quiet space", "Mat", "Crystals optional"],
            bestFor: ["Feeling blocked", "Stress", "Low energy"],
            duration: "90 minutes",
            price: "₹1,499",
            includes: ["Guide PDF", "Meditation audio"],
        },

        "ancestral-healing": {
            symbol: "🕊️",
            title: "Ancestral Healing Ritual",
            description: "Heal generational trauma and connect with your lineage.",
            fullDescription: "We carry ancestral patterns in our DNA...",
            benefits: ["Release trauma", "Family healing", "Inner peace"],
            whatToExpect: ["Ritual", "Meditation", "Prayer"],
            whatYouNeed: ["Photos or names", "Candles", "Altar space"],
            bestFor: ["Family trauma", "Patterns"],
            duration: "75 minutes",
            price: "₹1,699",
            includes: ["Ritual guide", "Practice PDF"],
        },
    };

    const ritual = ritualData[ritualId];

    if (!ritual) {
        return (
            <div className="detail-page">
                <div className="detail-container">
                    <button onClick={() => navigate("/")} className="back-button">
                        ← Back to Home
                    </button>
                    <h2>Ritual Not Found</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="detail-page">
            <div className="detail-container">
                <button onClick={() => navigate(-1)} className="back-button">
                    ← Go Back
                </button>

                <div className="detail-header">
                    <div className="detail-icon">{ritual.symbol}</div>
                    <h1>{ritual.title}</h1>
                    <p>{ritual.description}</p>
                </div>

                <section>
                    <h2>About</h2>
                    <p>{ritual.fullDescription}</p>
                </section>

                <section>
                    <h2>Benefits</h2>
                    <ul>
                        {ritual.benefits.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </section>

                <div className="detail-info-grid">
                    <div>Duration: {ritual.duration}</div>
                    <div>Price: {ritual.price}</div>
                </div>

                <button onClick={() => navigate("/")} className="book-now-button">
                    Book Ritual
                </button>
            </div>
        </div>
    );
}

export default RitualDetailPage;