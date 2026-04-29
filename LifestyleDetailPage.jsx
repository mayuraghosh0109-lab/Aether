import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./DetailPages.css";

function LifestyleDetailPage() {
    const { lifestyleId } = useParams();
    const navigate = useNavigate();

    const lifestyleData = {
        "0": {
            title: "Numerology Reading",
            icon: "🔢",
            description:
                "Unlock the hidden meanings behind numbers in your life. Discover your life path, destiny number, and personal year vibrations.",
            fullDescription:
                "Numerology is an ancient practice that reveals the mystical relationship between numbers and life events. Through careful analysis of your birth date and name, we uncover the numeric patterns that influence your personality, relationships, and life purpose.",
            benefits: [
                "Understand your life path and purpose",
                "Discover your strengths and challenges",
                "Learn about compatibility with others",
                "Gain insights into career and finances",
                "Identify favorable times for major decisions",
                "Unlock hidden talents and abilities",
            ],
            whatToExpect: [
                "Personal consultation (60 minutes)",
                "Calculation of your core numbers",
                "Life path number interpretation",
                "Destiny and soul urge numbers",
                "Personal year forecast",
                "Written report with recommendations",
            ],
            whatYouNeed: [
                "Full birth date (day, month, year)",
                "Full birth name as on certificate",
                "Current name (if different)",
                "Specific questions or focus areas",
            ],
            bestFor: [
                "Self-discovery seekers",
                "Those at life crossroads",
                "Career planning",
                "Relationship guidance",
                "Understanding life patterns",
            ],
            duration: "60 minutes",
            price: "₹800",
            includes: ["Personal consultation", "Detailed report", "Ongoing email support"],
        },

        "1": {
            title: "Vastu Consultation",
            icon: "🏛️",
            description:
                "Harmonize your living or workspace with ancient Vastu principles to enhance prosperity, health, and positive energy flow.",
            fullDescription:
                "Vastu Shastra is the ancient Indian science of architecture and design that creates harmony between your space and natural energies.",
            benefits: [
                "Enhanced positive energy in your space",
                "Improved health and wellbeing",
                "Better sleep and relaxation",
                "Increased prosperity and abundance",
                "Harmonious relationships",
                "Reduced stress and anxiety",
            ],
            whatToExpect: [
                "Comprehensive space analysis (90 minutes)",
                "Direction and placement recommendations",
                "Color and element suggestions",
                "Remedies for Vastu defects",
                "Room-by-room guidance",
                "Detailed Vastu report",
            ],
            whatYouNeed: [
                "Floor plan or sketch of your space",
                "Compass direction of main entrance",
                "Photos of each room (optional)",
                "Specific concerns or issues",
            ],
            bestFor: [
                "New home setup",
                "Renovations and remodeling",
                "Business prosperity",
                "Health issues in the family",
            ],
            duration: "90 minutes",
            price: "₹1,500",
            includes: ["Space analysis", "Detailed report", "Remedy suggestions", "Follow-up"],
        },

        "2": {
            title: "Crystal Healing Session",
            icon: "💎",
            description:
                "Experience the therapeutic power of crystals to restore balance and promote healing.",
            fullDescription:
                "Crystal healing harnesses vibrational properties of crystals to restore energy balance.",
            benefits: [
                "Deep relaxation and stress relief",
                "Energy blockage removal",
                "Emotional healing",
                "Physical pain reduction",
            ],
            whatToExpect: [
                "Energy assessment",
                "Crystal selection",
                "Guided healing session",
                "Energy balancing",
            ],
            whatYouNeed: [
                "Comfortable clothing",
                "Open mindset",
                "Healing intentions",
            ],
            bestFor: ["Stress relief", "Emotional healing", "Sleep improvement"],
            duration: "60 minutes",
            price: "₹1,200",
            includes: ["Crystal session", "Take-home crystal", "Instructions"],
        },

        "3": {
            title: "Chakra Balancing",
            icon: "🌈",
            description:
                "Align your seven energy centers for physical and emotional wellbeing.",
            fullDescription:
                "Chakra balancing restores energy flow and harmony in your system.",
            benefits: [
                "Restored energy flow",
                "Emotional balance",
                "Mental clarity",
                "Better sleep",
            ],
            whatToExpect: [
                "Chakra assessment",
                "Energy healing session",
                "Meditation guidance",
            ],
            whatYouNeed: ["Quiet space", "Comfortable clothing"],
            bestFor: ["Feeling stuck", "Emotional imbalance", "Fatigue"],
            duration: "70 minutes",
            price: "₹1,000",
            includes: ["Assessment", "Healing session", "Guide"],
        },
    };

    const lifestyle = lifestyleData[lifestyleId];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [lifestyleId]);

    if (!lifestyle) {
        return (
            <div className="detail-page">
                <div className="detail-container">
                    <button onClick={() => navigate("/")} className="back-button">
                        ← Back to Home
                    </button>
                    <h2>Service Not Found</h2>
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
                    <div className="detail-icon">{lifestyle.icon}</div>
                    <h1>{lifestyle.title}</h1>
                    <p>{lifestyle.description}</p>
                </div>

                <section>
                    <h2>About</h2>
                    <p>{lifestyle.fullDescription}</p>
                </section>

                <section>
                    <h2>Benefits</h2>
                    <ul>
                        {lifestyle.benefits.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </section>

                <div className="detail-info-grid">
                    <div>Duration: {lifestyle.duration}</div>
                    <div>Price: {lifestyle.price}</div>
                </div>

                <button
                    onClick={() => navigate("/")}
                    className="book-now-button"
                >
                    Book Now
                </button>
            </div>
        </div>
    );
}

export default LifestyleDetailPage;