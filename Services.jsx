import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Services() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            const snapshot = await getDocs(collection(db, "services"));
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setServices(data);
        };

        fetchServices();
    }, []);

    return (
        <div>
            <h2>Services</h2>

            {services.length === 0 ? (
                <p>No services found</p>
            ) : (
                services.map(service => (
                    <div key={service.id}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))
            )}
        </div>
    );
}